import { estado } from './datosDemo.js';
import { horaActual, escapar, datosFormulario } from './utilidades.js';
import { encabezado, opcion, panel, tabla } from './componentes.js';
import { membresiaVigente, nombrePlan } from './reglasDemo.js';

export function vistaAsistencias() {
    const opciones = estado.clientes.map(c =>
        opcion(c.id, c.name + ' · ' + (membresiaVigente(c) ? 'Vigente' : 'Sin pase vigente'))).join('');
    const formulario = `<form id="visit-form">
        <label class="field">Cliente<select name="client">${opciones}</select></label>
        <button class="btn primary">Registrar ingreso</button>
    </form>`;
    return encabezado('Asistencias', 'Ingresos registrados en la sesión') +
        panel('Registrar ingreso', formulario) + '<div class="gap"></div>' +
        panel('Últimos ingresos', estado.asistencias.length ?
            tabla(['Hora', 'Cliente', 'Plan'], estado.asistencias) : 'Todavía no hay ingresos.');
}

export function registrarIngreso(evento, renderizar) {
    const datos = datosFormulario(evento.target);
    const cliente = estado.clientes.find(c => c.id === Number(datos.client));
    if (membresiaVigente(cliente)) {
        estado.asistencias.unshift([horaActual(), escapar(cliente.name), escapar(nombrePlan(cliente.plan))]);
        estado.aviso = 'Ingreso registrado.';
    } else {
        estado.aviso = 'El cliente necesita un pase vigente.';
    }
    renderizar();
}
