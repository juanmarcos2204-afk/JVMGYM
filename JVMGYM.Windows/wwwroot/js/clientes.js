    import { estado } from './datosDemo.js';
    import { EstadoNavegacion } from './estadoNavegacion.js';

    import {
        escapar,
        datosFormulario
    } from './utilidades.js';

    import {
        boton,
        botonFila,
        encabezado,
        panel,
        tabla,
        buscador,
        campo,
        confirmarAccion,
        paginador
    } from './componentes.js';

    import {
        enviarACsharp,
        alRecibirDeCsharp
    } from './bridge.js';


    // ====================================
    // VARIABLES DEL MÓDULO
    // ====================================

    let registroPendiente = null;
    let edicionPendiente = null;
    let cambioEstadoPendiente = null;

    let idClienteEdicion = null;
    let clienteEdicion = null;
    let idClienteDetalle = null;

    const navegacionClientes = new EstadoNavegacion(10);


    // ====================================
    // VISTA DEL LISTADO
    // ====================================

    export function vistaClientes() {

        const filtros = `
            <div class="toolbar clientes-filtros">

                <input id="buscarCliente"
                       class="search"
                       placeholder="Buscar por nombre, apellido o DNI"
                       aria-label="Buscar cliente"
                       value="${escapar(navegacionClientes.textoBuscar ?? '')}">

                <select id="filtroActivoClientes"
                        aria-label="Filtrar por estado">

                    <option value=""
                        ${navegacionClientes.filtroActivo === null
                ? 'selected' : ''}>
                        Todos los estados
                    </option>

                    <option value="true"
                        ${navegacionClientes.filtroActivo === true
                ? 'selected' : ''}>
                        Activos
                    </option>

                    <option value="false"
                        ${navegacionClientes.filtroActivo === false
                ? 'selected' : ''}>
                        Inactivos
                    </option>

                </select>

            </div>
        `;

        return encabezado(
            'Clientes',
            'Registro y estado de socios',
            boton('+ Nuevo cliente', 'newClient', 'primary')
        ) +

            panel(
                'Listado de clientes',

                filtros +

                `<div id="listadoClientes">
                Cargando clientes...
            </div>

            <div id="paginacionClientes"></div>`
            );
    }
    // ====================================
    // SOLICITAR CLIENTES A C#
    // ====================================

    export function obtenerClientes() {

        const enviado = enviarACsharp({

            accion: "clientes.listar",

            datos: {
                paginaActual: navegacionClientes.paginaActual,
                filtroActivo: navegacionClientes.filtroActivo,
                textoBuscar: navegacionClientes.textoBuscar
            }
        });

        if (!enviado) {
            mostrarErrorListado("No se pudo conectar con C#.");
        }
    }


    // ====================================
    // MOSTRAR CLIENTES
    // ====================================

    function mostrarClientes(clientes) {

        const contenedor =
            document.getElementById("listadoClientes");

        if (!contenedor) return;

        if (clientes.length === 0) {

            contenedor.innerHTML = `
            <div class="empty">
                No se encontraron clientes que coincidan
                con los criterios de búsqueda.
            </div>
        `;

            return;
        }
        const filas = clientes.map(cliente => [

            escapar(cliente.idCliente),
            escapar(cliente.nombre),
            escapar(cliente.apellido),
            escapar(cliente.dni),
            escapar(cliente.fechaAlta),

            cliente.activo
                ? '<span class="estado-cliente activo">Activo</span>'
                : '<span class="estado-cliente inactivo">Inactivo</span>',

            botonFila("Ver detalle", 'detailClient:' + cliente.idCliente) +

            botonFila("Editar", 'editClient:' + cliente.idCliente) +

            (cliente.activo

                ? botonFila(
                    "Desactivar",
                    'desactivarCliente:' + cliente.idCliente
                )

                : botonFila(
                    "Activar",
                    'activarCliente:' + cliente.idCliente
                )
            )
        ]);

        contenedor.innerHTML = tabla(
            [
                'ID',
                'Nombre',
                'Apellido',
                'DNI',
                'Fecha de alta',
                'Estado',
                'Acciones'
            ],
            filas
        );
    }


    function mostrarErrorListado(mensaje) {

        const contenedor =
            document.getElementById("listadoClientes");

        if (contenedor) {
            contenedor.textContent = mensaje;
        }
    }


    // ====================================
    // VISTA NUEVO CLIENTE
    // ====================================

    export function vistaNuevoCliente() {

        const formulario = `
            <form id="client-form">

                <div class="two">

                    ${campo('Nombre', 'name')}

                    ${campo('Apellido', 'surname')}

                    ${campo('DNI', 'dni')}

                    ${campo('Teléfono', 'phone', 'tel', false)}

                </div>

                ${campo(
            'Domicilio (opcional)',
            'address',
            'text',
            false
        )}

                <div id="mensajeRegistro" role="status"></div>

                <div class="form-actions">

                    ${boton('Cancelar', 'clients')}

                    <button type="submit" class="btn primary">
                        Guardar cliente
                    </button>

                </div>

            </form>
        `;

        return encabezado(
            'Nuevo cliente',
            'Ingresá los datos del socio'
        ) +

            `<div class="form-wrap">
            ${panel('Datos personales', formulario)}
        </div>`;
    }


    // ====================================
    // REGISTRAR CLIENTE
    // ====================================

    export function registrarCliente(evento, navegar) {

        if (registroPendiente) return;

        const formulario = evento.target;

        const datos = datosFormulario(formulario);

        const cliente = {

            nombre: datos.name.trim(),

            apellido: datos.surname.trim(),

            dni: datos.dni.trim(),

            telefono: (datos.phone ?? "").trim(),

            domicilio: (datos.address ?? "").trim()
        };

        const botonGuardar = formulario.querySelector(
            'button[type="submit"]'
        );

        botonGuardar.disabled = true;

        registroPendiente = {
            formulario,
            navegar
        };

        const enviado = enviarACsharp({

            accion: "clientes.agregar",

            datos: cliente

        });

        if (!enviado) {

            registroPendiente = null;

            botonGuardar.disabled = false;

            document.getElementById("mensajeRegistro")
                .textContent = "No se pudo conectar con C#.";
        }
    }


    // ====================================
    // RESULTADO DEL REGISTRO
    // ====================================

    function procesarResultadoRegistro(respuesta) {

        const pendiente = registroPendiente;

        registroPendiente = null;

        if (!pendiente) return;

        if (
            document.getElementById("client-form")
            !== pendiente.formulario
        ) {
            return;
        }

        if (respuesta.exito) {

            estado.aviso = respuesta.mensaje;

            pendiente.navegar("clients");

        } else {

            document.getElementById("mensajeRegistro")
                .textContent = respuesta.mensaje;

            pendiente.formulario
                .querySelector('button[type="submit"]')
                .disabled = false;
        }
    }


    // ====================================
    // SELECCIONAR CLIENTE PARA EDITAR
    // ====================================

    export function seleccionarClienteEdicion(id) {

        idClienteEdicion = Number(id);

        clienteEdicion = null;
    }


    // ====================================
    // VISTA EDITAR CLIENTE
    // ====================================

    export function vistaEditarCliente() {

        return encabezado(
            'Editar cliente',
            'Modificar los datos del socio'
        ) +

            panel(
                'Datos personales',

                `<div id="contenedorEdicion">
                Cargando cliente...
            </div>`
            );
    }


    // ====================================
    // SOLICITAR DATOS DEL CLIENTE
    // ====================================

    export function obtenerClienteParaEditar() {

        const enviado = enviarACsharp({

            accion: "clientes.obtenerParaEditar",

            datos: {
                idCliente: idClienteEdicion
            }

        });

        if (!enviado) {

            const contenedor =
                document.getElementById("contenedorEdicion");

            if (contenedor) {
                contenedor.textContent =
                    "No se pudo conectar con C#.";
            }
        }
    }


    // ====================================
    // CARGAR FORMULARIO DE EDICIÓN
    // ====================================

    function mostrarFormularioEdicion(respuesta) {

        const contenedor =
            document.getElementById("contenedorEdicion");

        if (!contenedor) return;

        if (!respuesta.exito) {

            contenedor.textContent = respuesta.mensaje;

            return;
        }

        if (respuesta.datos.idCliente !== idClienteEdicion) {
            return;
        }

        clienteEdicion = respuesta.datos;

        contenedor.innerHTML = `

            <form id="client-edit-form">

                <div class="two">

                    ${campo('Nombre', 'name')}

                    ${campo('Apellido', 'surname')}

                    ${campo('DNI', 'dni')}

                    ${campo('Teléfono', 'phone', 'tel', false)}

                </div>

                ${campo(
            'Domicilio (opcional)',
            'address',
            'text',
            false
        )}

                <div id="mensajeEdicion" role="status"></div>

                <div class="form-actions">

                    ${boton('Cancelar', 'clients')}

                    <button type="submit" class="btn primary">
                        Guardar cambios
                    </button>

                </div>

            </form>
        `;

        const formulario =
            document.getElementById("client-edit-form");

        formulario.elements.namedItem("name").value =
            clienteEdicion.nombre;

        formulario.elements.namedItem("surname").value =
            clienteEdicion.apellido;

        formulario.elements.namedItem("dni").value =
            clienteEdicion.dni;

        formulario.elements.namedItem("phone").value =
            clienteEdicion.telefono ?? "";

        formulario.elements.namedItem("address").value =
            clienteEdicion.domicilio ?? "";
    }


    // ====================================
    // GUARDAR MODIFICACIONES
    // ====================================

    export function editarCliente(evento, navegar) {

        if (edicionPendiente || !clienteEdicion) return;

        const formulario = evento.target;

        const datos = datosFormulario(formulario);

        const cliente = {

            idCliente: clienteEdicion.idCliente,

            nombre: datos.name.trim(),

            apellido: datos.surname.trim(),

            dni: datos.dni.trim(),

            telefono: (datos.phone ?? "").trim(),

            domicilio: (datos.address ?? "").trim(),

            fechaAlta: clienteEdicion.fechaAlta,

            activo: clienteEdicion.activo
        };

        const botonGuardar = formulario.querySelector(
            'button[type="submit"]'
        );

        botonGuardar.disabled = true;

        edicionPendiente = {
            formulario,
            navegar
        };

        const enviado = enviarACsharp({

            accion: "clientes.editar",

            datos: cliente

        });

        if (!enviado) {

            edicionPendiente = null;

            botonGuardar.disabled = false;

            document.getElementById("mensajeEdicion")
                .textContent = "No se pudo conectar con C#.";
        }
    }


    // ====================================
    // RESULTADO DE LA EDICIÓN
    // ====================================

    function procesarResultadoEdicion(respuesta) {

        const pendiente = edicionPendiente;

        edicionPendiente = null;

        if (!pendiente) return;

        if (
            document.getElementById("client-edit-form")
            !== pendiente.formulario
        ) {
            return;
        }

        if (respuesta.exito) {

            estado.aviso = respuesta.mensaje;

            pendiente.navegar("clients");

        } else {

            document.getElementById("mensajeEdicion")
                .textContent = respuesta.mensaje;

            pendiente.formulario
                .querySelector('button[type="submit"]')
                .disabled = false;
        }
    }


    // ====================================
    // RECIBIR RESPUESTAS DE C#
    // ====================================

    alRecibirDeCsharp(function (respuesta) {

        console.log("Respuesta de C#:", respuesta);

        switch (respuesta.accion) {

            case "clientes.listar":

                if (respuesta.exito) {

                    if (!document.getElementById("listadoClientes"))
                        break;

                    if (respuesta.datos.paginaActual !==
                        navegacionClientes.paginaActual)
                        break;

                    navegacionClientes.actualizar(
                        respuesta.datos.totalRegistros
                    );

                    if (navegacionClientes.totalRegistros > 0 &&
                        navegacionClientes.paginaActual !==
                        respuesta.datos.paginaActual) {

                        obtenerClientes();
                        break;
                    }

                    mostrarClientes(respuesta.datos.items);

                    mostrarPaginacion();

                } else {

                    mostrarErrorListado(respuesta.mensaje);
                }

                break;
            case "clientes.agregar":

                procesarResultadoRegistro(respuesta);

                break;

            case "clientes.obtenerParaEditar":

                mostrarFormularioEdicion(respuesta);

                break;

            case "clientes.editar":

                procesarResultadoEdicion(respuesta);

                break;

            case "clientes.cambiarEstado":

                procesarCambioEstado(respuesta);

                break;

            case "clientes.detalle":

                mostrarDetalleCliente(respuesta);

                break;
        }
    });
    function mostrarDetalleCliente(respuesta) {

        const contenedor = document.getElementById(
            "contenedorDetalleCliente"
        );

        if (!contenedor) return;

        if (!respuesta.exito) {
            contenedor.textContent = respuesta.mensaje;
            return;
        }

        const { cliente, membresias } = respuesta.datos;

        if (cliente.idCliente !== idClienteDetalle) return;

        const estadoCliente = cliente.activo
            ? '<span class="estado-cliente activo">Activo</span>'
            : '<span class="estado-cliente inactivo">Inactivo</span>';

        contenedor.innerHTML = `
            <div class="detalle-cliente">

                <div class="detalle-encabezado">

                    <div class="detalle-identidad">

                        <div class="detalle-avatar">
                            ${escapar(cliente.nombre.charAt(0))}
                            ${escapar(cliente.apellido.charAt(0))}
                        </div>

                        <div>
                            <h2>${escapar(cliente.nombreCompleto)}</h2>

                            <p>Cliente #${escapar(cliente.idCliente)}</p>

                            ${estadoCliente}
                        </div>

                    </div>

                    ${boton(
                        'Editar cliente',
                        'editClient:' + cliente.idCliente,
                        'primary'
                    )}

                </div>

                <div class="detalle-grid">

                    ${panel('Datos personales', `
                        <div class="detalle-datos">

                            ${datoDetalle('DNI', cliente.dni)}

                            ${datoDetalle(
                                'Fecha de alta',
                                formatearFechaDetalle(cliente.fechaAlta)
                            )}

                            ${datoDetalle('Teléfono', cliente.telefono)}

                            ${datoDetalle('Domicilio', cliente.domicilio)}

                        </div>
                    `)}

                    ${panel(
                        'Membresía actual',
                        mostrarMembresiaActual(membresias)
                    )}

                </div>

                ${panel(
                    'Historial de membresías',
                    mostrarHistorialMembresias(membresias)
                )}

            </div>
        `;
    }      

    export async function cambiarEstadoCliente(id, activo, navegar) {

        if (cambioEstadoPendiente) return;

        cambioEstadoPendiente = navegar;

        const titulo = activo
            ? "Activar cliente"
            : "Desactivar cliente";

        const mensaje = activo
            ? "¿Deseás reactivar este cliente?"
            : "¿Deseás desactivar este cliente? Su historial de pagos y membresías se conservará.";

        const confirmado = await confirmarAccion(
            titulo,
            mensaje,
            activo ? "Activar" : "Desactivar"
        );

        if (!confirmado) {

            cambioEstadoPendiente = null;

            return;
        }

        const enviado = enviarACsharp({

            accion: "clientes.cambiarEstado",

            datos: {
                idCliente: Number(id),
                activo: activo
            }
        });

        if (!enviado) {

            cambioEstadoPendiente = null;

            alert("No se pudo conectar con C#.");
        }
    }
    function procesarCambioEstado(respuesta) {

        const navegar = cambioEstadoPendiente;

        cambioEstadoPendiente = null;

        if (!navegar) return;

        if (respuesta.exito) {

            estado.aviso = respuesta.mensaje;

            if (estado.pagina === "clients") {
                navegar("clients");
            }

        } else {

            alert(respuesta.mensaje);
        }
    }
    function mostrarPaginacion() {

        const contenedor = document.getElementById(
            "paginacionClientes"
        );

        if (!contenedor) return;

        contenedor.innerHTML = paginador(
            navegacionClientes,
            "paginaCliente"
        );
    }   
    export function cambiarPaginaClientes(direccion) {

        const paginaAnterior =
            navegacionClientes.paginaActual;

        switch (direccion) {

            case "primera":
                navegacionClientes.irPrimera();
                break;

            case "anterior":
                navegacionClientes.irAnterior();
                break;

            case "siguiente":
                navegacionClientes.irSiguiente();
                break;

            case "ultima":
                navegacionClientes.irUltima();
                break;
        }

        if (paginaAnterior !== navegacionClientes.paginaActual) {

            obtenerClientes();
        }
    }
    export function cambiarFiltroClientes(valor) {

        clearTimeout(temporizadorBusqueda);

        if (valor === "") {

            navegacionClientes.filtroActivo = null;

        } else {

            navegacionClientes.filtroActivo = valor === "true";
        }

        navegacionClientes.irPrimera();

        obtenerClientes();
    }
    let temporizadorBusqueda = null;

    export function cambiarBusquedaClientes(valor) {

        navegacionClientes.textoBuscar =
            valor.trim() || null;

        navegacionClientes.irPrimera();

        clearTimeout(temporizadorBusqueda);

        temporizadorBusqueda = setTimeout(() => {

            if (estado.pagina === "clients") {

                obtenerClientes();
            }

        }, 300);
    }
    export function seleccionarClienteDetalle(id) {
        idClienteDetalle = Number(id);
    }   
    export function vistaDetalleCliente() {

        return encabezado(
            'Detalle del cliente',
            'Información personal e historial de membresías'
        ) + `
            <div id = "contenedorDetalleCliente">
                Cargando información del cliente...
            </div>
        `;
    }
    export function obtenerDetalleCliente() {
        enviarACsharp({
            accion: "clientes.detalle",
            datos: {
                idCliente: idClienteDetalle
            }
        });
    }
    function datoDetalle(titulo, valor) {

        return `
            <div class = "detalle-dato">
                <span>${escapar(titulo)}</span>
                <strong>
                ${escapar(String(valor || 'Sin informar'))}
                </strong>
            </div>
        `;
    }
    function formatearFechaDetalle(fecha) {

        if (!fecha) return 'Sin informar';

        const [anio, mes, dia] = fecha.split('-');

        return `${dia}/${mes}/${anio}`;
    }
    function obtenerEstadoMembresia(membresia) {

        const ahora = new Date();

        const hoy = [
            ahora.getFullYear(),
            String(ahora.getMonth() + 1).padStart(2, '0'),
            String(ahora.getDate()).padStart(2, '0')
        ].join('-');

        if (membresia.fin < hoy) return 'Vencida';

        if (!membresia.activo) return 'Inactiva';

        if (membresia.inicio > hoy) return 'Pendiente';

        return 'Vigente';
    }
    function mostrarMembresiaActual(membresias) {

        const actual = membresias.find(
            m => obtenerEstadoMembresia(m) === 'Vigente'
        );

        if (!actual) {
            return `
                <div class="detalle-datos">

                    <p>No posee una membresía vigente.</p>

                    <button class="btn primary" disabled>
                        Asignar membresía
                    </button>

                </div>
            `;
        }

        return `
            <div class="detalle-datos">

                <span class="estado-cliente activo">
                    Vigente
                </span>

                <h2>${escapar(actual.tipo)}</h2>

                ${datoDetalle(
            'Fecha de vencimiento',
            formatearFechaDetalle(actual.fin)
        )}

                <button class="btn primary" disabled>
                    Renovar membresía
                </button>

            </div>
        `;
    }
    function mostrarHistorialMembresias(membresias) {

        if (membresias.length === 0) {

            return `
                <div class="empty">
                    No hay membresías registradas.
                </div>
            `;
        }

        const filas = membresias.map(m => {

            const estado = obtenerEstadoMembresia(m);

            return [
                escapar(m.tipo),
                escapar(formatearFechaDetalle(m.inicio)),
                escapar(formatearFechaDetalle(m.fin)),

                `<span class="estado-cliente ${estado === 'Vigente' ? 'activo' : 'inactivo'
                }">
                    ${escapar(estado)}
                </span>`
            ];
        });

        return tabla(
            ['Plan', 'Inicio', 'Vencimiento', 'Estado'],
            filas
        );
    }