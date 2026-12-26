// Funciones reutilizables sin dependencia de las pantallas.
export const seleccionar = selector => document.querySelector(selector);

export function fechaLocal(dias = 0) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + dias);
    return fecha.toLocaleDateString('sv-SE');
}

export function horaActual() {
    return new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
}

export function dinero(importe) {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency', currency: 'ARS', maximumFractionDigits: 0
    }).format(importe);
}

// Escapa datos ingresados por el usuario antes de incorporarlos al HTML.
export function escapar(valor) {
    const caracteres = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(valor ?? '').replace(/[&<>"']/g, caracter => caracteres[caracter]);
}

export function formatearFecha(fecha) {
    return fecha ? fecha.split('-').reverse().join('/') : '—';
}

export function fechaVencimiento(inicio, dias) {
    const fecha = new Date(inicio + 'T12:00:00Z');
    fecha.setUTCDate(fecha.getUTCDate() + dias - 1);
    return fecha.toISOString().slice(0, 10);
}

export function siguienteId(lista) {
    return Math.max(0, ...lista.map(elemento => elemento.id)) + 1;
}

export function sumarImportes(lista) {
    return lista.reduce((total, elemento) => total + elemento.amount, 0);
}

export function datosFormulario(formulario) {
    return Object.fromEntries(new FormData(formulario));
}
