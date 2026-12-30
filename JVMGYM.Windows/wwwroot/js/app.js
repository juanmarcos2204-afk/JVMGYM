import { estado } from './datosDemo.js';

import {
    seleccionar,
    escapar
} from './utilidades.js';

import { boton } from './componentes.js';

import { botonTurno } from './reglasDemo.js';

import { vistaInicio } from './inicio.js';

import {
    vistaClientes,
    obtenerClientes,
    vistaNuevoCliente,
    registrarCliente,
    vistaEditarCliente,
    seleccionarClienteEdicion,
    obtenerClienteParaEditar,
    editarCliente,
    cambiarEstadoCliente,
    cambiarPaginaClientes,
    cambiarFiltroClientes,
    cambiarBusquedaClientes,
    vistaDetalleCliente,
    seleccionarClienteDetalle,
    obtenerDetalleCliente
} from './clientes.js';

import {
    vistaAsistencias,
    registrarIngreso
} from './asistencias.js';

import {
    vistaMembresias,
    vistaNuevoPlan,
    vistaCobro,
    actualizarCobro,
    cambiarDatosCobro,
    guardarPlan,
    cobrarMembresia
} from './membresias.js';

import { vistaPagos } from './pagos.js';

import {
    vistaVentas,
    cambiarCantidad,
    cambiarDatosVenta,
    confirmarVenta
} from './ventas.js';

import {
    vistaInventario,
    vistaNuevoProducto,
    guardarProducto
} from './inventario.js';

import {
    vistaCaja,
    vistaArqueo,
    actualizarDiferencia,
    confirmarTurno
} from './caja.js';

import {
    vistaConfiguracion,
    agregarDuracion,
    agregarMetodo
} from './configuracion.js';


const contenido = seleccionar('#content');


// ====================================
// PÁGINAS DEL SISTEMA
// ====================================

const paginas = {

    home: {
        titulo: 'Inicio',
        vista: vistaInicio
    },

    clients: {
        titulo: 'Clientes',
        vista: vistaClientes
    },

    newClient: {
        titulo: 'Clientes / Nuevo cliente',
        vista: vistaNuevoCliente,
        menu: 'clients'
    },

    editClient: {
        titulo: 'Clientes / Editar cliente',
        vista: vistaEditarCliente,
        menu: 'clients'
    },

    detailClient: {
        titulo: 'Clientes / Detalle del cliente',
        vista: vistaDetalleCliente,
        menu: 'clients'
    },

    plans: {
        titulo: 'Membresías',
        vista: vistaMembresias
    },

    newPlan: {
        titulo: 'Membresías / Nuevo plan',
        vista: vistaNuevoPlan,
        menu: 'plans'
    },

    charge: {
        titulo: 'Membresías / Cobrar',
        vista: vistaCobro,
        menu: 'plans'
    },

    visits: {
        titulo: 'Asistencias',
        vista: vistaAsistencias
    },

    payments: {
        titulo: 'Pagos',
        vista: vistaPagos
    },

    sales: {
        titulo: 'Ventas',
        vista: vistaVentas
    },

    inventory: {
        titulo: 'Inventario',
        vista: vistaInventario
    },

    newProduct: {
        titulo: 'Inventario / Nuevo producto',
        vista: vistaNuevoProducto,
        menu: 'inventory'
    },

    cash: {
        titulo: 'Caja',
        vista: vistaCaja
    },

    balance: {
        titulo: 'Caja / Turno',
        vista: vistaArqueo
    },

    settings: {
        titulo: 'Configuración',
        vista: vistaConfiguracion
    }
};


// ====================================
// NAVEGACIÓN
// ====================================

function navegar(pagina) {

    if (!Object.hasOwn(paginas, pagina)) return;

    estado.pagina = pagina;

    renderizar();

    document.querySelector(".main").scrollTop = 0;

    window.scrollTo(0, 0);
}


// ====================================
// RENDERIZAR PÁGINA
// ====================================

function renderizar() {

    const pagina = paginas[estado.pagina];

    seleccionar('#breadcrumb').textContent =
        pagina.titulo;

    const menuActivo = pagina.menu || estado.pagina;

    document.querySelectorAll('[data-page]').forEach(b => {

        const seleccionado =
            b.dataset.page === menuActivo;

        b.classList.toggle('selected', seleccionado);

        b.setAttribute(
            'aria-current',
            seleccionado ? 'page' : 'false'
        );

    });

    const caja = seleccionar('#cashstatus');

    caja.className =
        'status' + (estado.cajaAbierta ? '' : ' off');

    caja.innerHTML =
        '<span class="dot"></span> Caja ' +
        (estado.cajaAbierta ? 'abierta' : 'cerrada');

    const volver = estado.pagina === 'home'

        ? ''

        : `<div style="margin-bottom:16px">
            ${boton('← Volver al inicio', 'home')}
           </div>`;

    const aviso = estado.aviso

        ? `<div class="notice" role="status">
            ${escapar(estado.aviso)}
           </div>`

        : '';

    const advertencia =
        !estado.cajaAbierta &&
            ['sales', 'charge'].includes(estado.pagina)

            ? `<div class="notice">
            Abrí el turno para registrar cobros.
            ${botonTurno()}
           </div>`

            : '';

    const esModuloClientes =
        ['clients', 'newClient', 'editClient', 'detailClient']
            .includes(estado.pagina);

    const pie = esModuloClientes

        ? ''

        : `<div class="foot">
            Demostración con datos ficticios.
            Los cambios se pierden al recargar.
           </div>`;

    contenido.innerHTML =
        volver +
        aviso +
        advertencia +
        pagina.vista() +
        pie;

    estado.aviso = '';

    if (estado.pagina === 'charge') {

        actualizarCobro();
    }

    if (estado.pagina === 'clients') {

        obtenerClientes();
    }

    if (estado.pagina === 'editClient') {

        obtenerClienteParaEditar();
    }

    if (estado.pagina === 'detailClient') {

        obtenerDetalleCliente();
    }
}


// ====================================
// EVENTOS CLICK
// ====================================

document.addEventListener('click', evento => {

    const b = evento.target.closest('button');

    if (!b || b.disabled) return;

    if (b.dataset.page) {

        estado.clienteElegido = null;

        navegar(b.dataset.page);

        return;
    }

    if (!b.dataset.action) return;

    const [accion, id] = b.dataset.action.split(':');

    if (accion === "paginaCliente") {

        cambiarPaginaClientes(id);

        return;
    }

    if (accion === 'activarCliente') {

        cambiarEstadoCliente(id, true, navegar);

        return;
    }

    if (accion === 'desactivarCliente') {

        cambiarEstadoCliente(id, false, navegar);

        return;
    }

    if (Object.hasOwn(paginas, accion)) {

        if (accion === 'charge') {

            estado.clienteElegido =
                id ? Number(id) : null;
        }

        if (accion === 'editClient') {

            seleccionarClienteEdicion(id);
        }

        if (accion === 'detailClient') {

            seleccionarClienteDetalle(id);
        }

        navegar(accion);

        return;
    }

    if (accion === 'add') {

        cambiarCantidad(id, 1, renderizar);

    } else if (accion === 'subtract') {

        cambiarCantidad(id, -1, renderizar);

    } else if (accion === 'toggleCash') {

        navegar('balance');
    }
});


// ====================================
// EVENTOS INPUT
// ====================================

document.addEventListener('input', evento => {

    const campo = evento.target;

    if (campo.id === "buscarCliente") {

        cambiarBusquedaClientes(campo.value);

        return;
    }

    if (campo.name === 'value' && estado.cajaAbierta) {

        actualizarDiferencia(campo.value);
    }

    if (campo.id === 'search') {

        const consulta = campo.value.toLowerCase();

        contenido
            .querySelectorAll('tbody tr,[data-filter]')
            .forEach(fila => {

                fila.hidden = !(
                    fila.dataset.filter ||
                    fila.textContent.toLowerCase()
                ).includes(consulta);

            });
    }

    if (campo.closest('#charge-form')) {

        cambiarDatosCobro(campo);
    }
});


// ====================================
// EVENTOS CHANGE
// ====================================

document.addEventListener('change', evento => {
    if (evento.target.id === "filtroActivoClientes") {

        cambiarFiltroClientes(evento.target.value);
        return;
    }
    if (evento.target.closest('#charge-form')) {

        cambiarDatosCobro(evento.target);
    }

    if (evento.target.closest('#sale-form')) {

        cambiarDatosVenta(evento.target.form);
    }
});


// ====================================
// ACCIONES DE LOS FORMULARIOS
// ====================================

const accionesFormulario = {

    'client-form':
        e => registrarCliente(e, navegar),

    'client-edit-form':
        e => editarCliente(e, navegar),

    'visit-form':
        e => registrarIngreso(e, renderizar),

    'plan-form':
        e => guardarPlan(e, navegar, renderizar),

    'charge-form':
        e => cobrarMembresia(e, navegar),

    'sale-form':
        e => confirmarVenta(e, renderizar),

    'product-form':
        e => guardarProducto(e, navegar),

    'balance-form':
        e => confirmarTurno(e, navegar),

    'duration-form':
        e => agregarDuracion(e, renderizar),

    'method-form':
        e => agregarMetodo(e, renderizar)
};


// ====================================
// EVENTOS SUBMIT
// ====================================

document.addEventListener('submit', evento => {

    const accion =
        accionesFormulario[evento.target.id];

    if (!accion) return;

    evento.preventDefault();

    accion(evento);
});


// ====================================
// INICIALIZACIÓN
// ====================================

seleccionar('.date').textContent =
    new Date().toLocaleDateString(
        'es-AR',
        { dateStyle: 'long' }
    );

renderizar();