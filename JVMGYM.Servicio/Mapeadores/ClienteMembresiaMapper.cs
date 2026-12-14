using JVMGYM.Entidades;
using JVMGYM.Servicio.DTOs.Clientes;

namespace JVMGYM.Servicio.Mapeadores
{
    public static class ClienteMembresiaMapper
    {
        public static ClienteMembresiaListDto ToListDto(this ClientesMembresia clienteMembresia)
        {
            return new ClienteMembresiaListDto
            {
                IdClienteMembresia = clienteMembresia.IdClienteMembresia,
                Tipo = clienteMembresia.Membresias.Tipo,
                Precio = clienteMembresia.Membresias.Precio,
                DuracionMembresia = clienteMembresia.Membresias.DuracionMembresia?.Nombre,
                Inicio = clienteMembresia.Inicio,
                Fin = clienteMembresia.Fin,
                Activo = clienteMembresia.Activo
            };
        }
    }
}
