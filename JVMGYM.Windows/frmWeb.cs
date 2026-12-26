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

            string mensaje = e.TryGetWebMessageAsString();

            switch (mensaje)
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
    }
}
