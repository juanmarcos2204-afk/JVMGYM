import { estado } from './datosDemo.js';
import {
    seleccionar, escapar, dinero, formatearFecha, fechaVencimiento, fechaLocal,
    siguienteId, datosFormulario
} from './utilidades.js';
import {
    encabezado, panel, tabla, boton, botonFila, campo, campoNumerico, opcion,
    selectorMetodo
} from './componentes.js';
import { nombrePlan, estadoMembresia, proximoInicio } from './reglasDemo.js';

export function vistaMembresias() {
    const planes = estado.planes.map(p => [escapar(p.name), p.days + ' días', dinero(p.price)]);
    const socios = estado.clientes.map(c => [escapar(c.name), escapar(nombrePlan(c.plan)),
    formatearFecha(c.end), estadoMembresia(c), botonFila('Cobrar', 'charge:' + c.id)]);
    return encabezado('Membresías', 'Planes y renovaciones', boton('Cobrar membresía', 'charge', 'primary')) +
        panel('Planes disponibles', tabla(['Plan', 'Duración', 'Precio'], planes),
            boton('+ Nueva membresía', 'newPlan', 'primary')) +
        '<div class="gap"></div>' +
        panel('Membresías de clientes', tabla(['Socio', 'Plan', 'Vencimiento', 'Estado', ''], socios));
}

export function vistaNuevoPlan() {
    const opciones = estado.duraciones.map(d => opcion(d, d + ' días')).join('');
    const formulario = `<form id="plan-form">
        ${campo('Nombre', 'name')}
        <div class="two">
            <label class="field">Duración en días
                <input type="number" name="days" min="1" max="3650" required value="30" list="terms">
                <datalist id="terms">${opciones}</datalist>
            </label>
            ${campoNumerico('Precio (ARS)', 'price', 1)}
        </div>
        <div class="form-actions">${boton('Cancelar', 'plans')}
            <button class="btn primary" type="submit">Guardar plan</button></div>
    </form>`;
    return encabezado('Nueva membresía', 'Definí la duración y el precio') +
        `<div class="form-wrap">${panel('Datos del plan', formulario)}</div>`;
}

export function vistaCobro() {
    const cliente = estado.clientes.find(c => c.id === estado.clienteElegido) || estado.clientes[0];
    const clientes = estado.clientes.map(c => opcion(c.id, c.name, c.id === cliente?.id)).join('');
    const planes = estado.planes.map(p => opcion(p.id, p.name + ' · ' + dinero(p.price),
        p.id === (cliente?.plan || 1))).join('');
    const inicio = proximoInicio(cliente);
    const habilitado = estado.cajaAbierta && Boolean(cliente) && estado.planes.length > 0;
    const formulario = `<form id="charge-form">
        <label class="field">Cliente<select name="client">${clientes}</select></label>
        <label class="field">Plan<select name="plan">${planes}</select></label>
        <div class="two"><label class="field">Inicio de la membresía
            <input name="start" type="date" min="${inicio}" value="${inicio}" required>
        </label>${selectorMetodo(estado)}</div>
        <div class="line"><span>Vencimiento calculado</span><b id="expiry">—</b></div>
        <div class="total"><span>Total a cobrar</span><strong id="charge-total">—</strong></div>
        ${!estado.cajaAbierta ? '<div class="warning">Abrí la caja antes de registrar el cobro.</div>' : ''}
        ${!cliente ? '<div class="warning">No hay clientes registrados.</div>' : ''}
        <div class="form-actions">${boton('Cancelar', 'plans')}
            <button type="submit" class="btn primary" ${habilitado ? '' : 'disabled'}>Confirmar cobro</button>
        </div>
    </form>`;
    return encabezado('Cobrar membresía', 'Asignar un plan o renovar la cuota') +
        `<div class="form-wrap">${panel('Datos de la operación', formulario)}</div>`;
}

export function actualizarCobro() {
    const formulario = seleccionar('#charge-form');
    if (!formulario) return;
    const plan = estado.planes.find(p => p.id === Number(formulario.elements.plan.value));
    if (!plan) return;
    const inicio = formulario.elements.start.value;
    seleccionar('#charge-total').textContent = dinero(plan.price);
    seleccionar('#expiry').textContent = inicio ? formatearFecha(fechaVencimiento(inicio, plan.days)) : '—';
}

export function cambiarDatosCobro(elemento) {
    if (elemento.name === 'client') {
        const cliente = estado.clientes.find(c => c.id === Number(elemento.value));
        if (!cliente) return;
        const campos = elemento.form.elements;
        campos.start.value = campos.start.min = proximoInicio(cliente);
        campos.plan.value = cliente.plan || 1;
    }
    actualizarCobro();
}

export function guardarPlan(evento, navegar, renderizar) {
    const datos = datosFormulario(evento.target);
    const nombre = datos.name.trim();
    if (!nombre || estado.planes.some(p => p.name.toLowerCase() === nombre.toLowerCase())) {
        estado.aviso = 'Ingresá un nombre de plan distinto.';
        renderizar();
        return;
    }
    const dias = Number(datos.days);
    if (!estado.duraciones.includes(dias)) estado.duraciones.push(dias);
    estado.planes.push({ id: siguienteId(estado.planes), name: nombre, days: dias, price: Number(datos.price) });
    estado.aviso = 'Plan agregado.';
    navegar('plans');
}

// Cobro simulado: al integrar C#, el servicio debe validar la fecha,
// el pago, el turno y realizar la operación en la base de datos.
export function cobrarMembresia(evento, navegar) {
    if (!estado.cajaAbierta) return;
    const datos = datosFormulario(evento.target);
    const plan = estado.planes.find(p => p.id === Number(datos.plan));
    const cliente = estado.clientes.find(c => c.id === Number(datos.client));
    if (!plan || !cliente) return;
    cliente.plan = plan.id;
    cliente.end = fechaVencimiento(datos.start, plan.days);
    estado.pagos.push({
        shift: estado.turno, seq: estado.pagos.length + estado.ventas.length,
        client: cliente.name, concept: plan.name, method: datos.method, amount: plan.price, date: fechaLocal()
    });
    estado.aviso = 'Cobro registrado. Membresía vigente hasta el ' + formatearFecha(cliente.end) + '.';
    navegar('payments');
}
