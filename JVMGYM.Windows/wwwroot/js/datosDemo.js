import { fechaLocal, horaActual } from './utilidades.js';

// IMPORTANTE: datos ficticios, solamente en memoria.
// En la aplicación real cada módulo deberá obtenerlos de C#.
// Conservamos los nombres de campos del prototipo para no mezclar
// esta reorganización con un cambio en los DTOs de JVMGYM.
export const estado = {
    clientes: [
        { id: 1, name: 'Martina López', dni: '40.123.456', plan: 1, end: fechaLocal(5) },
        { id: 2, name: 'Tomás Benítez', dni: '42.876.123', plan: 1, end: fechaLocal(2) },
        { id: 3, name: 'Lucía Fernández', dni: '41.230.098', plan: 2, end: fechaLocal(45) },
        { id: 4, name: 'Santiago Díaz', dni: '39.450.231', plan: 1, end: fechaLocal(-3) }
    ],
    planes: [
        { id: 1, name: 'Pase mensual', price: 32000, days: 30 },
        { id: 2, name: 'Pase trimestral', price: 85000, days: 90 },
        { id: 3, name: 'Pase semanal', price: 12000, days: 7 }
    ],
    productos: [
        { id: 1, name: 'Agua mineral 500 ml', category: 'Bebidas', price: 1500, stock: 24 },
        { id: 2, name: 'Bebida isotónica', category: 'Bebidas', price: 2800, stock: 14 },
        { id: 3, name: 'Shaker 600 ml', category: 'Accesorios', price: 9500, stock: 8 },
        { id: 4, name: 'Barra de cereal', category: 'Alimentos', price: 2200, stock: 5 }
    ],
    pagos: [
        { client: 'Martina López', concept: 'Pase mensual', method: 'Efectivo', amount: 32000, date: fechaLocal() },
        { client: 'Lucía Fernández', concept: 'Pase trimestral', method: 'Transferencia', amount: 85000, date: fechaLocal() }
    ],
    ventas: [],
    carrito: {},
    cajaAbierta: true,
    fondo: 20000,
    metodos: ['Efectivo', 'Transferencia', 'Tarjeta'],
    duraciones: [7, 30, 90],
    pagina: 'home',
    aviso: '',
    clienteElegido: null,
    clienteVenta: '',
    metodoVenta: 'Efectivo',
    turno: 1,
    horaApertura: horaActual(),
    historial: [],
    asistencias: []
};
