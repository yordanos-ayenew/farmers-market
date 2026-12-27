using FarmersMarket.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace FarmersMarket.Api.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<User> Users => Set<User>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OrderItem> OrderItems => Set<OrderItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<User>(entity =>
        {
            entity.HasKey(u => u.Id);
            entity.Property(u => u.FullName).IsRequired().HasMaxLength(100);
            entity.Property(u => u.Email).IsRequired().HasMaxLength(150);
            entity.Property(u => u.PasswordHash).IsRequired();
            entity.Property(u => u.Role).HasConversion<string>().HasMaxLength(20).IsRequired();
            entity.Property(u => u.Location).HasMaxLength(100);
            entity.Property(u => u.CreatedUtc).IsRequired();
            entity.HasIndex(u => u.Email).IsUnique();
        });

        modelBuilder.Entity<Product>(entity =>
        {
            entity.HasKey(p => p.Id);
            entity.Property(p => p.Name).IsRequired().HasMaxLength(100);
            entity.Property(p => p.Description).HasMaxLength(500);
            entity.Property(p => p.Category).IsRequired().HasMaxLength(50);
            entity.Property(p => p.Unit).IsRequired().HasMaxLength(20);
            entity.Property(p => p.PriceEtb).HasPrecision(18, 2);
            entity.Property(p => p.ImageUrl).HasMaxLength(500);
            entity.Property(p => p.IsActive).HasDefaultValue(true);
            entity.Property(p => p.CreatedUtc).IsRequired();
            entity.Property(p => p.UpdatedUtc).IsRequired();

            entity.HasOne<User>()
                .WithMany()
                .HasForeignKey(p => p.FarmerId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasIndex(p => p.FarmerId);
            entity.HasIndex(p => new { p.IsActive, p.Category });

            entity.ToTable(t =>
            {
                t.HasCheckConstraint("CK_Products_PriceEtb_Positive", "\"PriceEtb\" > 0");
                t.HasCheckConstraint("CK_Products_StockQuantity_NonNegative", "\"StockQuantity\" >= 0");
            });
        });

        modelBuilder.Entity<Order>(entity =>
        {
            entity.HasKey(o => o.Id);
            entity.Property(o => o.Status).HasConversion<string>().HasMaxLength(20).IsRequired();
            entity.Property(o => o.TotalAmountEtb).HasPrecision(18, 2);
            entity.Property(o => o.CreatedUtc).IsRequired();
            entity.Property(o => o.UpdatedUtc).IsRequired();

            entity.HasOne<User>()
                .WithMany()
                .HasForeignKey(o => o.CustomerId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasOne<User>()
                .WithMany()
                .HasForeignKey(o => o.FarmerId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasIndex(o => o.CustomerId);
            entity.HasIndex(o => o.FarmerId);
            entity.HasIndex(o => o.Status);
        });

        modelBuilder.Entity<OrderItem>(entity =>
        {
            entity.HasKey(i => i.Id);
            entity.Property(i => i.ProductNameSnapshot).IsRequired().HasMaxLength(100);
            entity.Property(i => i.Unit).IsRequired().HasMaxLength(20);
            entity.Property(i => i.UnitPriceEtb).HasPrecision(18, 2);
            entity.Property(i => i.LineTotalEtb).HasPrecision(18, 2);

            entity.HasOne<Order>()
                .WithMany()
                .HasForeignKey(i => i.OrderId)
                .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne<Product>()
                .WithMany()
                .HasForeignKey(i => i.ProductId)
                .OnDelete(DeleteBehavior.Restrict);

            entity.HasIndex(i => i.OrderId);

            entity.ToTable(t =>
            {
                t.HasCheckConstraint("CK_OrderItems_Quantity_Positive", "\"Quantity\" > 0");
            });
        });
    }
}
