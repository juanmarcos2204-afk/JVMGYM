import { estado } from './datosDemo.js';
import { escapar, siguienteId, datosFormulario } from './utilidades.js';
import { boton, botonFila, encabezado, panel, tabla, buscador, campo } from './componentes.js';
import { nombrePlan, estadoMembresia } from './reglasDemo.js';
import {
    enviarACsharp,
    alRecibirDeCsharp 
} from './bridge.js';


// 1. Vista del listado: prepara el HTML. No consulta SQL Server.
export function vistaClientes() {
    obtenerClientes();

    return encabezado(
        'Clientes',
        'Registro y estado de socios'
    ) +
        panel(
        'Listado de clientes',
        buscador('Buscar cliente') +
        `<div id = "listadoClientes">
            Cargando clientes...
            </div >`
    );
       
}

// 2. Vista de alta: únicamente construye el formulario.
export function vistaNuevoCliente() {
    const formulario = `<form id="client-form">
        <div class="two">
            ${campo('Nombre', 'name')}
            ${campo('Apellido', 'surname')}
            ${campo('DNI', 'dni')}
            ${campo('Teléfono', 'phone', 'tel', false)}
        </div>
        ${campo('Domicilio (opcional)', 'address', 'text', false)}
        <div class="form-actions">
            ${boton('Cancelar', 'clients')}
            <button type="submit" class="btn" value="save">Guardar cliente</button>
            <button type="submit" class="btn primary" value="charge">Guardar y cobrar</button>
        </div>
    </form>`;
    return encabezado('Nuevo cliente', 'Ingresá los datos del socio') +
        `<div class="form-wrap">${panel('Datos personales', formulario)}</div>`;
}

// 3. Evento de alta: simulación original en memoria.
// Al conectar C#, cambiar esta función para enviar un ClienteCreateDto
// y mostrar éxito solamente cuando ClientesServicio confirme el guardado.
export function registrarCliente(evento, navegar, renderizar) {
    const datos = datosFormulario(evento.target);
    const dniNormalizado = datos.dni.replace(/\D/g, '');
    const existe = estado.clientes.some(c => c.dni.replace(/\D/g, '') === dniNormalizado);

    if (existe) {
        estado.aviso = 'Ya existe un cliente con ese DNI.';
        renderizar();
        return;
    }

    const cliente = {
        id: siguienteId(estado.clientes),
        name: (datos.name + ' ' + datos.surname).trim(),
        dni: datos.dni,
        phone: datos.phone,
        address: datos.address,
        plan: null,
        end: null
    };

    estado.clientes.push(cliente);
    estado.aviso = 'Cliente registrado correctamente.';

    if (evento.submitter?.value === 'charge') {
        estado.clienteElegido = cliente.id;
        navegar('charge');
    } else {
        navegar('clients');
    }
}
export function obtenerClientes() {
    enviarACsharp("clientes.listar");
}

alRecibirDeCsharp(function (respuesta) {

    console.log("Respuesta recibida:", respuesta);

    if (respuesta.accion === "clientes.listar"
        && respuesta.exito) {

        console.table(respuesta.datos.items);

        mostrarClientes(respuesta.datos.items);

    }

});
function mostrarClientes(clientes) {

    const contenedor = document.getElementById("listadoClientes");

    if (!contenedor) return;

    const filas = clientes.map(cliente => [
        escapar(cliente.idCliente),
        escapar(cliente.nombre),
        escapar(cliente.apellido)
    ]);

    contenedor.innerHTML = tabla(
        ['ID', 'Nombre', 'Apellido'],
        filas
    );
} 



