using JVMGYM.Servicio.DTOs.Clientes;
using JVMGYM.Servicio.Interfaces;
using System;
using System.ComponentModel;
using System.Windows.Forms;

namespace JVMGYM.Windows
{
    public partial class frmClientesDetalles : Form
    {
        private readonly IClientesServicio _clienteServicio;
        private ClienteDetailDto? _clienteDto;
        private BindingList<ClienteMembresiaListDto> _membresiasCliente = new();
        public frmClientesDetalles(IClientesServicio clienteServicio)
        {
            InitializeComponent();
            _clienteServicio = clienteServicio;

            dgvMembresias.AutoGenerateColumns = false;
            dgvMembresias.DataSource = _membresiasCliente;
        }

        public void SetCliente(ClienteDetailDto clienteDetailDto)
        {
            _clienteDto = clienteDetailDto;
        }

        private void btnCerrar_Click(object sender, EventArgs e)
        {
            Close();
        }

        private void frmClientesDetalles_Load(object sender, EventArgs e)
        {
            if (_clienteDto is not null)
            {
                txtNombre.Text = _clienteDto.Nombre.ToString();
                txtApellido.Text = _clienteDto.Apellido.ToString();
                txtDNI.Text = _clienteDto.DNI.ToString();
                txtTelefono.Text = _clienteDto.Telefono.ToString();
                txtDomicilio.Text = _clienteDto.Domicilio.ToString();
                txtFechaAlta.Text = _clienteDto.FechaAlta.ToString();
                txtActivo.Text = _clienteDto.Activo.ToString();
                txtNumeroCliente.Text = _clienteDto.IdCliente.ToString();
                ObtenerMembresias(_clienteDto.IdCliente);
            }
        }

        private void ObtenerMembresias(int idCliente)
        {
            _membresiasCliente = _clienteServicio.ObtenerMembresiasPorCliente(idCliente);
            dgvMembresias.DataSource = _membresiasCliente;
        }
    }
}
