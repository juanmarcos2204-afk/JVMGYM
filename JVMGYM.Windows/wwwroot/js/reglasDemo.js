// Cálculos de la demostración. NO sustituyen las validaciones y
// reglas de negocio de los servicios C# en una aplicación real.
import { estado } from './datosDemo.js';
import { fechaLocal, fechaVencimiento, sumarImportes, dinero, escapar } from './utilidades.js';
import { boton } from './componentes.js';

export function nombrePlan(id) {
    return estado.planes.find(plan => plan.id === id)?.name || 'Sin membresía';
}

export function membresiaVigente(cliente) {
    return Boolean(cliente?.end && cliente.end >= fechaLocal());
}

export function estadoMembresia(cliente) {
    const vigente = membresiaVigente(cliente);
    const texto = !cliente.end ? 'Sin plan' : vigente ? 'Vigente' : 'Vencida';
    return `<span class="status ${vigente ? '' : 'off'}"><span class="dot"></span>${texto}</span>`;
}

export function proximoInicio(cliente) {
    return membresiaVigente(cliente) ? fechaVencimiento(cliente.end, 2) : fechaLocal();
}

export function movimientosTurno() {
    return [...estado.pagos, ...estado.ventas]
        .filter(movimiento => (movimiento.shift || 1) === estado.turno)
        .sort((a, b) => (b.seq || 0) - (a.seq || 0));
}

export function recaudacion() {
    return sumarImportes(movimientosTurno());
}

export function porMedio(metodo) {
    return sumarImportes(movimientosTurno().filter(movimiento => movimiento.method === metodo));
}

export function efectivoEsperado() {
    return estado.fondo + porMedio('Efectivo');
}

export function botonTurno() {
    return boton(estado.cajaAbierta ? 'Cerrar turno' : 'Abrir turno', 'toggleCash', 'primary');
}

export function desgloseCaja() {
    const linea = (texto, importe) =>
        `<div class="line"><span class="muted">${escapar(texto)}</span><b>${dinero(importe)}</b></div>`;
    return estado.metodos.map(m => linea(m, porMedio(m))).join('') +
        linea('Fondo inicial', estado.fondo) + linea('Efectivo esperado', efectivoEsperado());
}
