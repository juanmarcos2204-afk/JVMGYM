using System;
using System.Collections.Generic;
using System.Text;

namespace JVMGYM.Servicio.DTOs.Clientes
{
    public class ClienteMembresiaListDto
    {
        public int IdClienteMembresia { get; set; }
        public string Tipo { get; set; } = null!;
        public decimal Precio { get; set; }
        public string? DuracionMembresia { get; set; }
        public DateOnly Inicio { get; set; }
        public DateOnly Fin { get; set; }
        public bool Activo { get; set; }
    }
}
