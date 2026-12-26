import { estado } from './datosDemo.js';
import { seleccionar, dinero, escapar, horaActual, sumarImportes, datosFormulario } from './utilidades.js';
import { encabezado, panel, tabla, boton, indicador, campoNumerico } from './componentes.js';
import { movimientosTurno, recaudacion, efectivoEsperado, desgloseCaja, botonTurno } from './reglasDemo.js';

export function vistaArqueo() {
    const abierta = estado.cajaAbierta;
    const formulario = `<form id="balance-form">
        ${abierta ? desgloseCaja() : ''}
        ${campoNumerico(abierta ? 'Efectivo contado (ARS)' : 'Fondo inicial (ARS)', 'value')}
        <div id="diff" aria-live="polite"></div>
        <div class="form-actions">${boton('Cancelar', 'cash')}
            <button class="btn primary">${abierta ? 'Confirmar cierre' : 'Confirmar apertura'}</button></div>
    </form>`;
    return encabezado(abierta ? 'Cerrar turno #' + estado.turno : 'Abrir turno #' + (estado.turno + 1),
        abierta ? 'Contá el efectivo físico, incluido el fondo inicial.' : 'Los movimientos anteriores quedan en el historial.') +
        `<div class="form-wrap">${panel(abierta ? 'Arqueo de caja' : 'Fondo de apertura', formulario)}</div>`;
}

export function vistaCaja() {
    const movimientos = movimientosTurno();
    const resumen = `<div class="metrics">
        ${indicador('Recaudado', dinero(recaudacion()), '＄')}
        ${indicador('Membresías', dinero(sumarImportes(movimientos.filter(x => x.concept))), '▤')}
        ${indicador('Ventas', dinero(sumarImportes(movimientos.filter(x => x.items))), '▱')}
        ${indicador('Efectivo esperado', dinero(efectivoEsperado()), '▥')}
    </div>`;
    const filas = movimientos.map(p => [escapar(p.concept || p.items), escapar(p.client),
    escapar(p.method), dinero(p.amount)]);
    const detalle = `<div class="split">
        ${panel('Movimientos del turno', filas.length ? tabla(['Concepto', 'Cliente', 'Medio', 'Importe'], filas) : 'Sin movimientos')}
        ${panel('Resumen por medio de pago', desgloseCaja())}
    </div>`;
    const historial = estado.historial.length ?
        tabla(['Turno', 'Horario', 'Fondo', 'Recaudado', 'Esperado', 'Contado', 'Diferencia'], estado.historial) :
        'Todavía no se cerraron turnos.';
    return encabezado('Caja', 'Turno #' + estado.turno + ' · ' +
        (estado.cajaAbierta ? 'Abierto desde ' + estado.horaApertura : 'Cerrado'), botonTurno()) +
        resumen + detalle + panel('Historial de cierres', historial);
}

export function actualizarDiferencia(valor) {
    const etiqueta = seleccionar('#diff');
    if (etiqueta && estado.cajaAbierta) etiqueta.textContent = 'Diferencia: ' + dinero(Number(valor) - efectivoEsperado());
}

export function confirmarTurno(evento, navegar) {
    const valor = Number(datosFormulario(evento.target).value);
    if (estado.cajaAbierta) {
        const esperado = efectivoEsperado();
        const diferencia = valor - esperado;
        estado.historial.unshift([estado.turno, estado.horaApertura + ' – ' + horaActual(),
        dinero(estado.fondo), dinero(recaudacion()), dinero(esperado), dinero(valor), dinero(diferencia)]);
        estado.cajaAbierta = false;
        estado.aviso = 'Turno cerrado. Diferencia: ' + dinero(diferencia);
    } else {
        estado.turno++;
        estado.horaApertura = horaActual();
        estado.fondo = valor;
        estado.cajaAbierta = true;
        estado.aviso = 'Turno abierto.';
    }
    navegar('cash');
}
