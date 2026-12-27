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
        'Registro y estado de socios',
        boton('+ Nuevo cliente', 'newClient', 'primary')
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
        <div id="mensajeRegistro" role="status"></div>

        <div class="form-actions">
            ${boton('Cancelar', 'clients')}

            <button type="submit" class="btn primary">
                Guardar cliente
            </button>
        </div>
        </form>`;
    return encabezado('Nuevo cliente', 'Ingresá los datos del socio') +
        `<div class="form-wrap">${panel('Datos personales', formulario)}</div>`;
}

// 3. Evento de alta: simulación original en memoria.
// Al conectar C#, cambiar esta función para enviar un ClienteCreateDto
// y mostrar éxito solamente cuando ClientesServicio confirme el guardado.
let registroPendiente = null;
export function registrarCliente(evento, navegar, renderizar) {

    if (registroPendiente) return;

    const formulario = evento.target;

    const datos = datosFormulario(formulario);

    const cliente = {
        nombre: datos.name.trim(),
        apellido: datos.surname.trim(),
        dni: datos.dni.trim(),
        telefono: datos.phone.trim(),
        domicilio: datos.address.trim()
    };

    const botonGuardar =
        formulario.querySelector('button[type = "submit"]');

    botonGuardar.disable = true;

    registroPendiente = {
        formulario,
        navegar
    };

    const enviado = enviarACsharp({
        accion: "clientes.agregar",
        datos: cliente  
    });

    if (!enviado) {
        registroPendiente = null
        botonGuardar.disabled = false;

        document.getElementById("mensajeRegistro")
            .textContent = "No se pudo conectar con C#";
    }
}

export function obtenerClientes() {
    enviarACsharp("clientes.listar");
}

alRecibirDeCsharp(function (respuesta) {

    switch (respuesta.accion) {

        case "clientes.listar":
            if (respuesta.exito) {

                mostrarClientes(respuesta.datos.items);
            }
        break;

        case "clientes.agregar":

            procesarResultadoRegistro(respuesta);
        break;
    }

});
function mostrarClientes(clientes) {

    const contenedor = document.getElementById("listadoClientes");

    if (!contenedor) return;

    const filas = clientes.map(cliente => [
        escapar(cliente.idCliente),
        escapar(cliente.nombre),
        escapar(cliente.apellido),
        escapar(cliente.dni),
        escapar(cliente.fechaAlta),
        cliente.activo ? "Activo" : "Inactivo"
    ]);

    contenedor.innerHTML = tabla(
        ['ID', 'Nombre', 'Apellido', 'DNI', 'FECHA ALTA', 'ESTADO'],
        filas
    );
} 

function procesarResultadoRegistro(respuesta) {

    const pendiente = registroPendiente;
    registroPendiente = null;

    if (!pendiente) return;

    if (document.getElementById("client-form") !== pendiente.formulario) return;

    if (respuesta.exito) {

        estado.aviso = respuesta.mensaje;

        pendiente.navegar("clients");

    }
    else {

        document.getElementById("mensajeRegistro")
            .textContent = respuesta.mensaje;

        pendiente.formulario
            .querySelector('button [type = "submit"]')
            .disable = false;
    }
}




