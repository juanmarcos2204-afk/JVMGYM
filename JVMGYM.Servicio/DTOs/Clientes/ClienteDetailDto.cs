using JVMGYM.Entidades;

namespace JVMGYM.Servicio.DTOs.Clientes
{
    public class ClienteDetailDto
    {
        public int IdCliente { get; set; }
        public string Nombre { get; set; } = null!;
        public string Apellido { get; set; } = null!;
        public string DNI { get; set; } = null!;
        public string Telefono { get; set; }
        public string Domicilio { get; set; }
        public DateOnly FechaAlta { get; set; }
        public string Activo { get; set; }
        public string NombreCompleto
        {
            get { return $"{Nombre} {Apellido}".Trim(); }
        }
        public ICollection<ClientesMembresia> ClienteMembresia { get; set; } = new List<ClientesMembresia>();
    }
}
