using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Text;
using System.Windows.Forms;

namespace JVMGYM.Windows
{
    public partial class frmWeb : Form
    {
        private readonly WebView2 _webView;
        public frmWeb()
        {
            InitializeComponent();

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

            if (mensaje == "probarConexion")
            {
                MessageBox.Show(
                    "¡JavaScript y C# están conectados!",
                    "JVMGYM",
                    MessageBoxButtons.OK,
                    MessageBoxIcon.Information);
            }
        }
    }
}
