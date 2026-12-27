using JVMGYM.Entidades;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace JVMGYM.Datos.EntityTypeConfigurations
{
    public class MetodosDePagoEntityTypeConfiguration : IEntityTypeConfiguration<MetodosDePago>
    {
        public void Configure(EntityTypeBuilder<MetodosDePago> builder)
        {
            builder.ToTable("MetodosDePago");

            builder.HasKey(mp => mp.IdMetodoPago);

            builder.Property(mp => mp.Nombre)
                .IsRequired()
                .HasMaxLength(30);
        }
    }
}
