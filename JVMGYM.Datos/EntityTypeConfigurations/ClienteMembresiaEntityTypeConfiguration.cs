using JVMGYM.Entidades;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace JVMGYM.Datos.EntityTypeConfigurations
{
    public class ClienteMembresiaEntityTypeConfiguration : IEntityTypeConfiguration<ClientesMembresia>
    {
        public void Configure(EntityTypeBuilder<ClientesMembresia> builder)
        {
            builder.ToTable("ClientesMembresias");
            builder.HasKey(cm => cm.IdClienteMembresia);
            builder.Property(cm => cm.Inicio);
            builder.Property(cm => cm.Fin);

            builder.HasOne(cm => cm.Cliente)
                .WithMany(c => c.ClienteMembresia)
                .HasForeignKey(cm => cm.IdCliente)
                .OnDelete(DeleteBehavior.Cascade);

            builder.HasOne(cm => cm.Membresias)
                .WithMany(m => m.ClienteMembresia)
                .HasForeignKey(cm => cm.IdMembresia)
                .OnDelete(DeleteBehavior.Cascade);

        }
    }
}
