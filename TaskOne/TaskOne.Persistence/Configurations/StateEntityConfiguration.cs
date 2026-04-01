using System;
using System.Collections.Generic;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TaskOne.Persistence.Configurations;

public sealed class StateEntityConfiguration : IEntityTypeConfiguration<State>
{
    public void Configure(EntityTypeBuilder<State> builder)
    {
        builder.ToTable("State");
        builder.HasKey(s => s.Id);
        builder
            .Property(s => s.Name)
            .IsRequired()
            .HasMaxLength(100);
        builder
            .Property(s => s.Code)
            .IsRequired()
            .HasMaxLength(2);

    }
}
