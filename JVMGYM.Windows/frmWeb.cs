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

                string ruta = Path.Combine(AppContext.BaseDirectory, "wwwroot");

                var navegador = _webView.CoreWebView2;

                navegador.SetVirtualHostNameToFolderMapping(
                    "JVMGYM.local",
                    ruta,
                  CoreWebView2HostResourceAccessKind.DenyCors);

                navegador.WebMessageReceived += RecibirMensaje;

                navegador.Navigate("https://JVMGYM.local/index.html");

            }
            catch (Exception ex)
            {

                MessageBox.Show(ex.Message);
            }
        }

        private void RecibirMensaje(
             object? sender,
             CoreWebView2WebMessageReceivedEventArgs e)
        {
            if (e.Source != "https://jvmgym.local/index.html")
                return;

            using var documento = JsonDocument.Parse(e.WebMessageAsJson);

            JsonElement mensaje = documento.RootElement;

            //Mensajes de texto
            if (mensaje.ValueKind == JsonValueKind.String)
            {
                switch (mensaje.GetString())
                {
                    case "probarConexion":

                        MessageBox.Show("¡Conexión Exitosa!");
                        break;

                    case "clientes.listar":

                        ObtenerClientes();

                        break;

                    case "cerrarSesion":

                        Close();

                        break;
                }
            }
            else if (mensaje.ValueKind == JsonValueKind.Object)
            {
                if (!mensaje.TryGetProperty("accion", out var accion))
                    return;
                if (accion.ValueKind != JsonValueKind.String)
                    return;

                switch (accion.GetString())
                {
                    case "clientes.agregar":
                        if (mensaje.TryGetProperty("datos", out var datos))
                        {
                            AgregarCliente(datos);
                        }
                        break;
                }
            }
        }

        private void ObtenerClientes()
        {
            try
            {
                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                var resultado = servicio.ObtenerPagina(1, 10);

                var respuesta = new
                {
                    accion = "clientes.listar",
                    exito = true,
                    datos = resultado
                };

                string json = JsonSerializer.Serialize(
                    respuesta,
                    new JsonSerializerOptions(JsonSerializerDefaults.Web)
                );

                _webView.CoreWebView2.PostWebMessageAsJson(json);

            }
            catch (Exception ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);

                BeginInvoke(new Action(() =>
                    MessageBox.Show(
                        ex.ToString(),
                        "Error al obtener clientes",
                        MessageBoxButtons.OK,
                        MessageBoxIcon.Error
                    )
                ));
            }
        }

        private void AgregarCliente(JsonElement datos)
        {
            try
            {
                var cliente = datos.Deserialize<ClienteCreateDto>(
                    new JsonSerializerOptions(JsonSerializerDefaults.Web)
                );

                if (cliente is null)
                    throw new ArgumentException("Datos del cliente inválidos.");
                if (string.IsNullOrWhiteSpace(cliente.Nombre) ||
                    string.IsNullOrWhiteSpace(cliente.Apellido) ||
                    string.IsNullOrWhiteSpace(cliente.DNI))
                {
                    throw new ArgumentException("El nombre, apellido y DNI son obligatorios");
                }

                cliente.FechaAlta = DateOnly.FromDateTime(DateTime.Today);
                cliente.Activo = true;
                cliente.Domicilio ??= string.Empty;

                using var scope = _scopeFactory.CreateScope();

                var servicio = scope.ServiceProvider
                    .GetRequiredService<IClientesServicio>();

                servicio.Agregar(cliente);

                var respuesta = new
                {
                    accion = "clientes.agregar",
                    exito = true,
                    mensaje = "Cliente registrado correctamente"
                };

                _webView.CoreWebView2.PostWebMessageAsJson(
                    JsonSerializer.Serialize(respuesta));
            }
            catch (ArgumentException ex)
            {
                System.Diagnostics.Debug.WriteLine(ex);

                var respuesta = new
                {
                    accion = "clientes.agregar",
                    exito = false,
                    mensaje = "No se pudo agregar el cliente."
                };

                _webView.CoreWebView2.PostWebMessageAsJson(
                    JsonSerializer.Serialize(respuesta)
                );
            }
        }
    }
}
