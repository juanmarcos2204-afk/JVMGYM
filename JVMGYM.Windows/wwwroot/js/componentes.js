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

export function confirmarAccion(
    titulo,
    mensaje,
    textoBoton = "Confirmar"
) {
    return new Promise(resolve => {

        const modal = document.createElement("dialog");

        modal.className = "modal-confirmacion";

        modal.setAttribute("aria-label", titulo);

        modal.innerHTML = `
            <form method="dialog">

                <div class="modal-icono">!</div>

                <h2 class="modal-titulo"></h2>

                <p class="modal-mensaje"></p>

                <div class="modal-acciones">

                    <button type="submit"
                            value="cancelar"
                            class="btn"
                            autofocus>
                        Cancelar
                    </button>

                    <button type="submit"
                            value="confirmar"
                            class="btn primary"
                            id="modal-confirmar">
                    </button>

                </div>

            </form>
        `;

        modal.querySelector(".modal-titulo")
            .textContent = titulo;

        modal.querySelector(".modal-mensaje")
            .textContent = mensaje;

        modal.querySelector("#modal-confirmar")
            .textContent = textoBoton;

        modal.addEventListener("close", () => {

            const confirmado =
                modal.returnValue === "confirmar";

            modal.remove();

            resolve(confirmado);

        }, { once: true });

        document.body.appendChild(modal);

        modal.showModal();
    });
}
export function paginador(navegacion, accion) {

    const esPrimera = navegacion.paginaActual <= 1;

    const esUltima =
        navegacion.paginaActual >= navegacion.totalPaginas;

    return `
        <div class="paginacion">

            <span class="paginacion-registros">
                ${navegacion.textoRegistros()}
            </span>

            <div class="paginacion-controles">

                <button type="button"
                        class="btn"
                        data-action="${accion}:primera"
                        aria-label="Primera página"
                        ${esPrimera ? 'disabled' : ''}>
                    «
                </button>

                <button type="button"
                        class="btn"
                        data-action="${accion}:anterior"
                        aria-label="Página anterior"
                        ${esPrimera ? 'disabled' : ''}>
                    ‹
                </button>

                <span class="paginacion-numero">
                    ${navegacion.textoPaginas()}
                </span>

                <button type="button"
                        class="btn"
                        data-action="${accion}:siguiente"
                        aria-label="Página siguiente"
                        ${esUltima ? 'disabled' : ''}>
                    ›
                </button>

                <button type="button"
                        class="btn"
                        data-action="${accion}:ultima"
                        aria-label="Última página"
                        ${esUltima ? 'disabled' : ''}>
                    »
                </button>

            </div>

        </div>
    `;
}