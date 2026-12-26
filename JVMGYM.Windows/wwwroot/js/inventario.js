import { estado } from './datosDemo.js';
import { escapar, dinero, siguienteId, datosFormulario } from './utilidades.js';
import { encabezado, panel, tabla, boton, buscador, campo, campoNumerico } from './componentes.js';

export function vistaInventario() {
    const filas = estado.productos.map(p => [escapar(p.name), escapar(p.category), dinero(p.price),
    p.stock + ' un.', p.stock <= 5 ? '<span class="status off">Stock bajo</span>' :
        '<span class="status">Disponible</span>']);
    return encabezado('Inventario', 'Catálogo y disponibilidad de productos',
        boton('+ Nuevo producto', 'newProduct', 'primary')) +
        panel('Productos', buscador('Buscar producto') +
            tabla(['Producto', 'Categoría', 'Precio', 'Stock', 'Estado'], filas));
}

export function vistaNuevoProducto() {
    const formulario = `<form id="product-form">
        ${campo('Nombre', 'name')}${campo('Categoría', 'category')}
        <div class="two">${campoNumerico('Precio de venta (ARS)', 'price', 1)}
            ${campoNumerico('Stock inicial', 'stock')}</div>
        <div class="form-actions">${boton('Cancelar', 'inventory')}
            <button type="submit" class="btn primary">Guardar producto</button></div>
    </form>`;
    return encabezado('Nuevo producto', 'Sumá artículos al catálogo') +
        `<div class="form-wrap">${panel('Datos del producto', formulario)}</div>`;
}

export function guardarProducto(evento, navegar) {
    const datos = datosFormulario(evento.target);
    estado.productos.push({
        id: siguienteId(estado.productos), name: datos.name, category: datos.category,
        price: Number(datos.price), stock: Number(datos.stock)
    });
    estado.aviso = 'Producto agregado al catálogo.';
    navegar('inventory');
}
