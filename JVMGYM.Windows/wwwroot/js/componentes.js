import { escapar } from './utilidades.js';

// Componentes visuales reutilizables. Las clases CSS son las originales.
export function boton(texto, accion, clase = '') {
    return `<button type="button" class="btn ${clase}" data-action="${escapar(accion)}">${texto}</button>`;
}

export function botonFila(texto, accion) {
    return `<button type="button" class="row-btn" data-action="${escapar(accion)}">${texto}</button>`;
}

export function encabezado(titulo, subtitulo, acciones = '') {
    return `
        <div class="heading">
            <div><h1>${titulo}</h1><div class="muted">${subtitulo}</div></div>
            ${acciones}
        </div>`;
}

export function panel(titulo, contenido, acciones = '') {
    return `
        <div class="panel">
            <div class="panel-head"><h2>${titulo}</h2>${acciones}</div>
            ${contenido}
        </div>`;
}

export function indicador(titulo, valor, icono, detalle = '') {
    return `<div class="metric">
        <div class="label">${titulo}<span>${icono}</span></div>
        <strong>${valor}</strong><div class="muted">${detalle}</div>
    </div>`;
}

export function acceso(texto, detalle, accion, icono) {
    return `<button class="action" type="button" data-action="${accion}">
        <span class="icon">${icono}</span>
        <span><b>${texto}</b><small>${detalle}</small></span><span class="arrow">›</span>
    </button>`;
}

// Los valores de texto de las filas se escapan en cada módulo.
// Algunas celdas contienen botones o estados HTML generados por la interfaz.
export function tabla(columnas, filas) {
    const cabecera = columnas.map(columna => `<th>${columna}</th>`).join('');
    const cuerpo = filas.map(fila => {
        const celdas = fila.map(celda => `<td>${celda}</td>`).join('');
        return `<tr>${celdas}</tr>`;
    }).join('');
    return `<div class="table-wrap"><table>
        <thead><tr>${cabecera}</tr></thead><tbody>${cuerpo}</tbody>
    </table></div>`;
}

export function opcion(valor, texto, seleccionada = false) {
    return `<option value="${escapar(valor)}"${seleccionada ? ' selected' : ''}>${escapar(texto)}</option>`;
}

export function campo(titulo, nombre, tipo = 'text', requerido = true) {
    return `<label class="field">${titulo}
        <input name="${nombre}" type="${tipo}" ${requerido ? 'required' : ''}>
    </label>`;
}

export function campoNumerico(titulo, nombre, minimo = 0) {
    return `<label class="field">${titulo}
        <input name="${nombre}" type="number" min="${minimo}" step="1" required>
    </label>`;
}

export function selectorMetodo(estado, valor = 'Efectivo') {
    return `<label class="field">Método de pago
        <select name="method">${estado.metodos.map(m => opcion(m, m, m === valor)).join('')}</select>
    </label>`;
}

export function buscador(texto) {
    return `<div class="toolbar">
        <input id="search" class="search" placeholder="${texto}" aria-label="${texto}">
    </div>`;
}
