using JVMGYM.Servicio.Dtos.Clientes;
using JVMGYM.Servicio.Interfaces;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System.Text.Json;

namespace JVMGYM.Windows
{
    public partial class frmWeb : Form
    {
        private readonly WebView2 _webView;
        private readonly IServiceScopeFactory _scopeFactory;

        private readonly JsonSerializerOptions _jsonOptions =
            new JsonSerializerOptions(JsonSerializerDefaults.Web);

        public frmWeb(IServiceScopeFactory scopeFactory)
        {
            InitializeComponent();

            _scopeFactory = scopeFactory;

            _webView = new WebView2();
            _webView.Dock = DockStyle.Fill;

            Controls.Add(_webView);

            WindowState = FormWindowState.Maximized;

            Load += frmWeb_Load;
        }

        private async void frmWeb_Load(object? sender, EventArgs e)
        {
            try
            {
                await _webView.EnsureCoreWebView2Async();

                string ruta = Path.Combine(
                    AppContext.BaseDirectory,
                    "wwwroot"
                );

                var navegador = _webView.CoreWebView2;

                navegador.SetVirtualHostNameToFolderMapping(
                    "JVMGYM.local",
                    ruta,
                    CoreWebView2HostResourceAccessKind.DenyCors
                );

                navegador.WebMessageReceived += RecibirMensaje;

                navegador.Navigate(
                    "https://JVMGYM.local/index.html"
                );
            }
            catch (Exception ex)
            {
                MessageBox.Show(ex.Message);
            }
        }

        // ====================================
        // RECEPCIÓN DE MENSAJES
        // ====================================

        private void RecibirMensaje(
            object? sender,
            CoreWebView2WebMessageReceivedEventArgs e)
        {
            if (e.Source != "https://jvmgym.local/index.html")
                return;

            try
            {
                using var documento =
                    JsonDocument.Parse(e.WebMessageAsJson);

                var mensaje = documento.RootElement;

                string? accion;
                JsonElement datos = default;

                if (mensaje.ValueKind == JsonValueKind.String)
                {
                    accion = mensaje.GetString();
                }
                else if (mensaje.ValueKind == JsonValueKind.Object)
                {
                    accion = mensaje
                        .GetProperty("accion")
                        .GetString();

                    mensaje.TryGetProperty("datos", out datos);
                }
                else
                {
                    return;
                }

                switch (accion)
                {
                    case "probarConexion":

                        BeginInvoke(new Action(() =>
                            MessageBox.Show("¡Conexión exitosa!")
                        ));

                        break;

                    case "clientes.listar":

                        ObtenerClientes(datos);

                        break;

                    case "clientes.agregar":

                        AgregarCliente(datos);

                        break;

                    case "clientes.obtenerParaEditar":

                        ObtenerClienteParaEditar(datos);

                        break;

                    case "clientes.editar":

                        EditarCliente(datos);

                        break;

                    case "clientes.cambiarEstado":

                        CambiarEstadoCliente(datos);

                        break;

                    case "clientes.detalle":

                        ObtenerDetalleCliente(datos);

                        break;

                    case "cerrarSesion":

                        Close();

                        break;
                }
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);
            }
        }

        private void ObtenerDetalleCliente(JsonElement datos)
        {
            try
            {

                int idCliente = datos
                    .GetProperty("idCliente")
                    .GetInt32();

                if (idCliente <= 0)
                {
                    throw new ArgumentOutOfRangeException("El ID del cliente debe ser mayor a cero");
                }

                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                var cliente = servicio.ObtenerPorId(idCliente)
                    ?? throw new KeyNotFoundException("Cliente no encontrado");

                var membresias = servicio
                    .ObtenerMembresiasPorCliente(idCliente)
                    .OrderByDescending(c => c.Inicio)
                    .ThenByDescending(c => c.IdClienteMembresia)
                    .ToList();

                EnviarRespuesta(new
                {
                    accion = "clientes.detalle",
                    exito = true,
                    datos = new
                    {
                        cliente = new
                        {
                            cliente.IdCliente,
                            cliente.Nombre,
                            cliente.Apellido,
                            cliente.NombreCompleto,
                            cliente.DNI,
                            cliente.Domicilio,
                            cliente.Telefono,
                            cliente.FechaAlta,
                            Activo = cliente.Activo == "Sí"
                        },
                        membresias
                    }
                });
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex.ToString());

                EnviarRespuesta(new
                {
                    accion = "clientes.detalle",
                    exito = false,
                    mensaje = "No se pudo obtener el detalle del cliente."
                });
            }
        }

        private void CambiarEstadoCliente(JsonElement datos)
        {
            try
            {
                int idCliente = datos
                    .GetProperty("idCliente")
                    .GetInt32();

                bool activo = datos
                    .GetProperty("activo")
                    .GetBoolean();

                if (idCliente <= 0)
                    throw new ArgumentOutOfRangeException("ID de cliente inválido");

                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                if (activo)
                {
                    servicio.Activar(idCliente);
                }
                else
                {
                    servicio.Desactivar(idCliente);
                }

                EnviarRespuesta(new
                {
                    accion = "clientes.cambiarEstado",
                    exito = true,
                    mensaje = activo
                    ? "Cliente activado correctamente."
                    : "Cliente desactivado correctamente."
                });
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);

                EnviarRespuesta(new
                {
                    accion = "clientes.cambiarEstado",
                    exito = false,
                    mensaje = "No se pudo cambiar el estado del cliente"
                });
            }
        }

        // ====================================
        // ENVIAR RESPUESTA A JAVASCRIPT
        // ====================================

        private void EnviarRespuesta(object respuesta)
        {
            string json = JsonSerializer.Serialize(
                respuesta,
                _jsonOptions
            );

            _webView.CoreWebView2.PostWebMessageAsJson(json);
        }

        // ====================================
        // LISTAR CLIENTES
        // ====================================

        private void ObtenerClientes(JsonElement datos)
        {
            try
            {
                int paginaActual = 1;
                int cantidadPorPagina = 10;
                bool? filtroActivo = null;
                string? textoBuscar = null;

                if (datos.ValueKind == JsonValueKind.Object)
                {
                    paginaActual = datos
                        .GetProperty("paginaActual")
                        .GetInt32();

                    if (datos.TryGetProperty("textoBuscar", out var texto))
                    {
                        if (texto.ValueKind == JsonValueKind.String)
                        {
                            textoBuscar = texto.GetString();
                        }
                    }

                    if (datos.TryGetProperty("filtroActivo", out var filtro))
                    {
                        if (filtro.ValueKind != JsonValueKind.Null)
                        {
                            filtroActivo = filtro.GetBoolean();
                        }
                    }
                }

                if (paginaActual <= 0)
                {
                    throw new ArgumentOutOfRangeException(
                        nameof(paginaActual),
                        "Página inválida.");
                }

                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                var resultado = servicio.ObtenerPagina(
                    paginaActual,
                    cantidadPorPagina,
                    filtroActivo,
                    textoBuscar
                );

                EnviarRespuesta(new
                {
                    accion = "clientes.listar",
                    exito = true,
                    datos = resultado
                });
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);

                EnviarRespuesta(new
                {
                    accion = "clientes.listar",
                    exito = false,
                    mensaje = "No se pudieron obtener los clientes."
                });
            }
        }
        // ====================================
        // AGREGAR CLIENTE
        // ====================================

        private void AgregarCliente(JsonElement datos)
        {
            try
            {
                var cliente = datos.Deserialize<ClienteCreateDto>(
                    _jsonOptions
                );

                if (cliente is null)
                {
                    throw new ArgumentException(
                        "Datos del cliente inválidos."
                    );
                }

                if (string.IsNullOrWhiteSpace(cliente.Nombre) ||
                    string.IsNullOrWhiteSpace(cliente.Apellido) ||
                    string.IsNullOrWhiteSpace(cliente.DNI))
                {
                    throw new ArgumentException(
                        "El nombre, apellido y DNI son obligatorios."
                    );
                }

                cliente.FechaAlta =
                    DateOnly.FromDateTime(DateTime.Today);

                cliente.Activo = true;
                cliente.Domicilio ??= string.Empty;

                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                servicio.Agregar(cliente);

                EnviarRespuesta(new
                {
                    accion = "clientes.agregar",
                    exito = true,
                    mensaje = "Cliente registrado correctamente."
                });
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);

                EnviarRespuesta(new
                {
                    accion = "clientes.agregar",
                    exito = false,
                    mensaje = ex is ArgumentException
                        ? ex.Message
                        : "No se pudo registrar el cliente."
                });
            }
        }

        // ====================================
        // OBTENER CLIENTE PARA EDITAR
        // ====================================

        private void ObtenerClienteParaEditar(JsonElement datos)
        {
            try
            {
                int idCliente = datos
                    .GetProperty("idCliente")
                    .GetInt32();

                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                var cliente = servicio.ObtenerParaEditar(idCliente);

                EnviarRespuesta(new
                {
                    accion = "clientes.obtenerParaEditar",
                    exito = true,
                    datos = cliente
                });
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);

                EnviarRespuesta(new
                {
                    accion = "clientes.obtenerParaEditar",
                    exito = false,
                    mensaje = "No se pudieron obtener los datos del cliente."
                });
            }
        }

        // ====================================
        // EDITAR CLIENTE
        // ====================================

        private void EditarCliente(JsonElement datos)
        {
            try
            {
                var cliente = datos.Deserialize<ClienteEditDto>(
                    _jsonOptions
                );

                if (cliente is null || cliente.IdCliente <= 0)
                {
                    throw new ArgumentException(
                        "Datos del cliente inválidos."
                    );
                }

                if (string.IsNullOrWhiteSpace(cliente.Nombre) ||
                    string.IsNullOrWhiteSpace(cliente.Apellido) ||
                    string.IsNullOrWhiteSpace(cliente.DNI))
                {
                    throw new ArgumentException(
                        "El nombre, apellido y DNI son obligatorios."
                    );
                }

                cliente.Domicilio ??= string.Empty;

                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                servicio.Editar(cliente);

                EnviarRespuesta(new
                {
                    accion = "clientes.editar",
                    exito = true,
                    mensaje = "Cliente modificado correctamente."
                });
            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);

                EnviarRespuesta(new
                {
                    accion = "clientes.editar",
                    exito = false,
                    mensaje = ex is ArgumentException
                        ? ex.Message
                        : "No se pudo modificar el cliente."
                });
            }
        }
    }
}