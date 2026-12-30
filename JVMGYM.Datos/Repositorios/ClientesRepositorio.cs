using JVMGYM.Datos.Interfaces;
using JVMGYM.Entidades;
using Microsoft.EntityFrameworkCore;

namespace JVMGYM.Datos.Repositorios
{
    public class ClientesRepositorio : Repositorio<Cliente>, IClientesRepositorio
    {
        public ClientesRepositorio(AppDbContext context) : base(context)
        {
        }

        public bool Existe(Cliente cliente)
        {
            return _context.Clientes.Any(c => c.DNI == cliente.DNI &&
                c.IdCliente != cliente.IdCliente);
        }

        public List<Cliente> FiltrarPorActivo(bool activo)
        {
            return _context.Clientes.Where(c => c.Activo == activo).ToList();
        }

        public List<ClientesMembresia> ObtenerMembresiasPorCliente(int idCliente)
        {
            return _context.ClientesMembresias
                .AsNoTracking()
                .Where(cm => cm.IdCliente == idCliente)
                .Include(cm => cm.Membresias)
                .ThenInclude(m => m.DuracionMembresia)
                .ToList();
        }

        public (List<Cliente> lista, int cantidadRegistros) ObtenerPagina(int paginaActual, int cantidadPorPagina,
            bool? filtroActivo = null, string? textoBuscar = null)
        {
            IQueryable<Cliente> query = _context.Clientes.AsNoTracking();

            if (filtroActivo is not null)
            {
                query = query.Where(c => c.Activo == filtroActivo);
            }

            if (!string.IsNullOrWhiteSpace(textoBuscar))
            {
                textoBuscar = textoBuscar.Trim();

                query = query.Where(c =>
                c.Nombre.Contains(textoBuscar)||
                c.Apellido.Contains(textoBuscar)||
                (c.DNI != null && c.DNI.Contains(textoBuscar)));
            }
            
            var cantidad = query.Count();
            
            var lista = query
                .OrderBy(c => c.Apellido)
                .ThenBy(c => c.Nombre)
                .ThenBy(c => c.IdCliente)
                .Skip(cantidadPorPagina * (paginaActual - 1))
                .Take(cantidadPorPagina)
                .ToList();
            
            return (lista, cantidad);
        }
    }
}
