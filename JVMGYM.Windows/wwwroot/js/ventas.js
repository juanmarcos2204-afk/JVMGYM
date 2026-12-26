import { estado } from './datosDemo.js';
import { escapar, dinero, fechaLocal, datosFormulario } from './utilidades.js';
import { encabezado, panel, tabla, boton, buscador, opcion, selectorMetodo } from './componentes.js';

function itemsCarrito() {
    return Object.entries(estado.carrito).filter(([, cantidad]) => cantidad > 0)
        .map(([id, cantidad]) => ({ producto: estado.productos.find(p => p.id === Number(id)), cantidad }))
        .filter(item => item.producto);
}

function tarjetaProducto(producto) {
    const agotado = (estado.carrito[producto.id] || 0) >= producto.stock;
    return `<div class="product" data-filter="${escapar(producto.name.toLowerCase())}">
        <div><b>${escapar(producto.name)}</b>
            <div class="muted">Stock: ${producto.stock} · ${dinero(producto.price)}</div></div>
        <button class="btn small" data-action="add:${producto.id}" ${agotado ? 'disabled' : ''}>+ Agregar</button>
    </div>`;
}

function filaCarrito({ producto, cantidad }) {
    return `<div class="cart-item">
        <div><b>${escapar(producto.name)}</b><div class="muted">${dinero(producto.price * cantidad)}</div></div>
        <div class="quantity">
            <button data-action="subtract:${producto.id}" aria-label="Quitar unidad">−</button>
            ${cantidad}
            <button data-action="add:${producto.id}" aria-label="Sumar unidad"
                ${cantidad >= producto.stock ? 'disabled' : ''}>+</button>
        </div>
    </div>`;
}

export function vistaVentas() {
    const items = itemsCarrito();
    const total = items.reduce((s, x) => s + x.producto.price * x.cantidad, 0);
    const catalogo = buscador('Buscar producto') + estado.productos.map(tarjetaProducto).join('');
    const carrito = items.length ? items.map(filaCarrito).join('') :
        '<div class="empty">Agregá un producto para empezar.</div>';
    const clientes = opcion('', 'Consumidor final', estado.clienteVenta === '') +
        estado.clientes.map(c => opcion(c.id, c.name, estado.clienteVenta === String(c.id))).join('');
    const formulario = `<form id="sale-form">
        <label class="field">Cliente (opcional)<select name="client">${clientes}</select></label>
        ${selectorMetodo(estado, estado.metodoVenta)}
        <div class="total"><span>Total</span><strong>${dinero(total)}</strong></div>
        ${!estado.cajaAbierta ? '<div class="warning">La caja está cerrada.</div>' : ''}
        <button class="btn primary full" type="submit"
            ${!estado.cajaAbierta || !items.length ? 'disabled' : ''}>Confirmar venta</button>
    </form>`;
    const recientes = estado.ventas.length ? '<div class="gap"></div>' +
        panel('Ventas recientes', tabla(['Cliente', 'Productos', 'Método', 'Total'],
            estado.ventas.slice().reverse().map(v => [escapar(v.client), escapar(v.items),
            escapar(v.method), dinero(v.amount)]))) : '';
    return encabezado('Nueva venta', 'Punto de venta de productos', boton('Inventario', 'inventory')) +
        `<div class="pos">${panel('Productos', catalogo)}${panel('Venta actual', carrito + formulario)}</div>` +
        recientes;
}

export function cambiarCantidad(id, cantidad, renderizar) {
    const producto = estado.productos.find(p => p.id === Number(id));
    if (!producto) return;
    const actual = estado.carrito[id] || 0;
    estado.carrito[id] = Math.max(0, Math.min(producto.stock, actual + cantidad));
    renderizar();
}

export function cambiarDatosVenta(formulario) {
    estado.clienteVenta = formulario.elements.client.value;
    estado.metodoVenta = formulario.elements.method.value;
}

// Simulación. En producción no descontar stock ni confirmar ventas en JS:
// enviar los detalles al servicio C# y refrescar datos tras confirmación.
export function confirmarVenta(evento, renderizar) {
    if (!estado.cajaAbierta) return;
    const datos = datosFormulario(evento.target);
    const items = itemsCarrito();
    if (!items.length || items.some(x => x.cantidad > x.producto.stock)) return;
    let total = 0;
    const etiquetas = [];
    for (const { producto, cantidad } of items) {
        producto.stock -= cantidad;
        total += producto.price * cantidad;
        etiquetas.push(cantidad + ' × ' + producto.name);
    }
    estado.ventas.push({
        shift: estado.turno, seq: estado.pagos.length + estado.ventas.length,
        client: estado.clientes.find(c => c.id === Number(datos.client))?.name || 'Consumidor final',
        items: etiquetas.join(', '), amount: total, method: datos.method, date: fechaLocal()
    });
    estado.carrito = {};
    estado.clienteVenta = '';
    estado.aviso = 'Venta registrada. Stock y caja actualizados.';
    renderizar();
}
