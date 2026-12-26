import { estado } from './datosDemo.js';
import { dinero, escapar, formatearFecha } from './utilidades.js';
import { encabezado, panel, tabla, boton } from './componentes.js';

export function vistaPagos() {
    const filas = estado.pagos.slice().reverse().map(p => [
        formatearFecha(p.date), escapar(p.client), escapar(p.concept), escapar(p.method), dinero(p.amount)
    ]);
    return encabezado('Pagos', 'Historial de cobros de membresías', boton('Registrar pago', 'charge', 'primary')) +
        panel('Cobros registrados', tabla(['Fecha', 'Cliente', 'Concepto', 'Método', 'Importe'], filas));
}
    