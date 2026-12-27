import { estado } from './datosDemo.js';
import { escapar, datosFormulario } from './utilidades.js';
import { encabezado, panel, campo, campoNumerico } from './componentes.js';

export function vistaConfiguracion() {
    const duraciones = estado.duraciones.map(d => `<span class="tag">${d} días</span>`).join('');
    const metodos = estado.metodos.map(m => `<span class="tag">${escapar(m)}</span>`).join('');
    const formularioDuracion = `<div class="tags">${duraciones}</div>
        <form id="duration-form" style="margin-top:15px">
            ${campoNumerico('Nueva duración (días)', 'days', 1)}
            <button type="submit" class="btn">Agregar duración</button>
        </form>`;
    const formularioMetodo = `<div class="tags">${metodos}</div>
        <form id="method-form" style="margin-top:15px">
            ${campo('Nuevo método', 'name')}
            <button type="submit" class="btn">Agregar método</button>
        </form>`;
    return encabezado('Configuración', 'Parámetros del sistema') +
        `<div class="split">${panel('Duración de membresías', formularioDuracion)}
            ${panel('Métodos de pago', formularioMetodo)}</div>`;
}

export function agregarDuracion(evento, renderizar) {
    const dias = Number(datosFormulario(evento.target).days);
    if (!estado.duraciones.includes(dias)) estado.duraciones.push(dias);
    renderizar();
}

export function agregarMetodo(evento, renderizar) {
    const nombre = datosFormulario(evento.target).name.trim();
    if (nombre && !estado.metodos.includes(nombre)) estado.metodos.push(nombre);
    renderizar();
}
