using JVMGYM.Datos.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace JVMGYM.Datos.Repositorios
{
    public class Repositorio<T> : IRepositorio<T> where T : class
    {
        protected readonly AppDbContext _context;
        protected readonly DbSet<T> _dbSet;

        public Repositorio(AppDbContext context)
        {
            _context = context;
            _dbSet = context.Set<T>();
        }

        public virtual List<T> ObtenerTodos()
        {
            return _dbSet.ToList();
        }

        public virtual T? ObtenerPorId(int id)
        {
            return _dbSet.Find(id);
        }

        public virtual void Agregar(T entidad)
        {
            _dbSet.Add(entidad);
        }

        public virtual void Editar(T entidad)
        {
            var entrada = _context.Entry(entidad);

            var clavePrimaria = entrada.Metadata.FindPrimaryKey()
                ?? throw new InvalidOperationException(
                    "La entidad no tiene clave primaria.");

            var valoresClave = clavePrimaria.Properties
                .Select(p => entrada.Property(p.Name).CurrentValue)
                .ToArray();

            var entidadEnDb = _dbSet.Find(valoresClave);

            if (entidadEnDb is null)
            {
                throw new KeyNotFoundException(
                    "No se encontró la entidad.");
            }

            _context.Entry(entidadEnDb)
                .CurrentValues.SetValues(entidad);
        }

        public virtual void Eliminar(int id)
        {
            var entidadEnDb = _dbSet.Find(id);

            if (entidadEnDb is null)
            {
                throw new KeyNotFoundException(
                    $"No se encuentra entidad con ID {id}");
            }

            _dbSet.Remove(entidadEnDb);
        }
    }
}