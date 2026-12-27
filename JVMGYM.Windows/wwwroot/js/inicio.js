import { estado } from './datosDemo.js';
import { dinero, escapar, formatearFecha, sumarImportes } from './utilidades.js';
import { acceso, boton, botonFila, encabezado, indicador, panel, tabla } from './componentes.js';
import {
    botonTurno, desgloseCaja, efectivoEsperado, membresiaVigente,
    movimientosTurno, nombrePlan, recaudacion
} from './reglasDemo.js';

export function vistaInicio() {
    const movimientos = movimientosTurno();
    const detalle = estado.cajaAbierta ? 'Abierto desde las ' + estado.horaApertura : 'Cerrado';

    const resumen = `<div class="metrics">
        ${indicador('Clientes', estado.clientes.length, '♙',
        estado.clientes.filter(membresiaVigente).length + ' con plan vigente')}
        ${indicador('Recaudado en el turno', dinero(recaudacion()), '＄', movimientos.length + ' operaciones')}
        ${indicador('Membresías', dinero(sumarImportes(movimientos.filter(x => x.concept))), '▤',
            'Ventas: ' + dinero(sumarImportes(movimientos.filter(x => x.items))))}
        ${indicador('Efectivo esperado', dinero(efectivoEsperado()), '▥',
                estado.cajaAbierta ? 'Turno abierto' : 'Turno cerrado')}
    </div>`;

    const acciones = `<div class="action-list">
        ${acceso('Registrar cliente', 'Dar de alta a un nuevo socio', 'newClient', '＋')}
        ${acceso('Cobrar membresía', 'Asignar o renovar un plan', 'charge', '▤')}
        ${acceso('Registrar ingreso', 'Verificar el pase del socio', 'visits', '↳')}
        ${acceso('Nueva venta', 'Vender productos del gimnasio', 'sales', '▱')}
    </div>`;

    const caja = `<div class="muted">Total recaudado · Sin fondo inicial</div>
        <div class="amount">${dinero(recaudacion())}</div>
        ${desgloseCaja()}
        ${boton('Ver caja y movimientos', 'cash', 'full')}`;

    const vencimientos = estado.clientes.filter(c => c.end)
        .sort((a, b) => a.end.localeCompare(b.end)).slice(0, 3)
        .map(c => [escapar(c.name), escapar(nombrePlan(c.plan)),
        formatearFecha(c.end), botonFila('Renovar', 'charge:' + c.id)]);

    return encabezado('Resumen del turno', 'Turno #' + estado.turno + ' · ' + detalle, botonTurno()) +
        resumen + `<div class="split">${panel('Acciones rápidas', acciones)}${panel('Caja del turno', caja)}</div>` +
        panel('Próximos vencimientos', tabla(['Cliente', 'Membresía', 'Vence', ''], vencimientos));
}
