using JVMGYM.Entidades;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace JVMGYM.Datos.EntityTypeConfigurations
{
    public class ClienteEntityTypeConfiguration : IEntityTypeConfiguration<Cliente>
    {
        public void Configure(EntityTypeBuilder<Cliente> builder)
        {
            builder.ToTable("Clientes");

            builder.HasKey(c => c.IdCliente);
            
            builder.Property(c => c.Nombre)
                .IsRequired()
                .HasMaxLength(50);
            builder.Property(c => c.Apellido)
                .IsRequired()
                .HasMaxLength(50);
            builder.Property(c => c.DNI)
                .IsRequired()
                .HasMaxLength(10);
            builder.Property(c => c.Telefono)
                .IsRequired()
                .HasMaxLength(30);
            builder.Property(c => c.Domicilio)
                .HasMaxLength(30);
            builder.Property(c => c.FechaAlta);
            builder.Property(c => c.Activo);
        }
    }
}
