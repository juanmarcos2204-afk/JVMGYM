using JVMGYM.Entidades;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace JVMGYM.Datos.EntityTypeConfigurations
{
    public class DuracionMembresiaEntityTypeConfiguration : IEntityTypeConfiguration<DuracionMembresia>
    {
        public void Configure(EntityTypeBuilder<DuracionMembresia> builder)
        {
            builder.ToTable("DuracionesMembresias");

            builder.HasKey(dm => dm.IdDuracionMembresia);

            builder.Property(dm => dm.Nombre)
                .IsRequired()
                .HasMaxLength(30);
        }
    }
}
