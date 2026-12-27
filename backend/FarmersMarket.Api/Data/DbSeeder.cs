using FarmersMarket.Api.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

namespace FarmersMarket.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(
        AppDbContext db,
        IPasswordHasher<User> passwordHasher,
        IConfiguration configuration)
    {
        if (await db.Users.AnyAsync())
        {
            return;
        }

        var demoPassword = configuration["Seed:DemoPassword"] ?? "Farmers@123";
        var now = DateTime.UtcNow;

        var customer = new User
        {
            Id = Guid.Parse("10000000-0000-0000-0000-000000000001"),
            FullName = "Aster Bekele",
            Email = "aster@example.com",
            Role = UserRole.Customer,
            Location = "Addis Ababa",
            CreatedUtc = now
        };
        customer.PasswordHash = passwordHasher.HashPassword(customer, demoPassword);

        var abebe = new User
        {
            Id = Guid.Parse("20000000-0000-0000-0000-000000000001"),
            FullName = "Abebe Tadesse",
            Email = "abebe@example.com",
            Role = UserRole.Farmer,
            Location = "Bishoftu",
            CreatedUtc = now
        };
        abebe.PasswordHash = passwordHasher.HashPassword(abebe, demoPassword);

        var liya = new User
        {
            Id = Guid.Parse("20000000-0000-0000-0000-000000000002"),
            FullName = "Liya Worku",
            Email = "liya@example.com",
            Role = UserRole.Farmer,
            Location = "Holeta",
            CreatedUtc = now
        };
        liya.PasswordHash = passwordHasher.HashPassword(liya, demoPassword);

        var mekdes = new User
        {
            Id = Guid.Parse("20000000-0000-0000-0000-000000000003"),
            FullName = "Mekdes Girma",
            Email = "mekdes@example.com",
            Role = UserRole.Farmer,
            Location = "Sululta",
            CreatedUtc = now
        };
        mekdes.PasswordHash = passwordHasher.HashPassword(mekdes, demoPassword);

        var admin = new User
        {
            Id = Guid.Parse("30000000-0000-0000-0000-000000000001"),
            FullName = "Market Admin",
            Email = "admin@example.com",
            Role = UserRole.Admin,
            Location = "Addis Ababa",
            CreatedUtc = now
        };
        admin.PasswordHash = passwordHasher.HashPassword(admin, demoPassword);

        db.Users.AddRange(customer, abebe, liya, mekdes, admin);

        db.Products.AddRange(
            new Product
            {
                Id = Guid.Parse("40000000-0000-0000-0000-000000000001"),
                FarmerId = abebe.Id,
                Name = "Ripe tomatoes",
                Description = "Fresh, firm tomatoes picked from a nearby family farm.",
                Category = "Vegetables",
                Unit = "kg",
                PriceEtb = 80m,
                StockQuantity = 24,
                IsActive = true,
                ImageUrl = "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=900&q=80",
                CreatedUtc = now,
                UpdatedUtc = now
            },
            new Product
            {
                Id = Guid.Parse("40000000-0000-0000-0000-000000000002"),
                FarmerId = abebe.Id,
                Name = "Red onions",
                Description = "Crisp red onions suited for daily cooking and wot.",
                Category = "Vegetables",
                Unit = "kg",
                PriceEtb = 95m,
                StockQuantity = 18,
                IsActive = true,
                CreatedUtc = now,
                UpdatedUtc = now
            },
            new Product
            {
                Id = Guid.Parse("40000000-0000-0000-0000-000000000003"),
                FarmerId = liya.Id,
                Name = "Highland potatoes",
                Description = "Clean, firm potatoes freshly harvested in Holeta.",
                Category = "Vegetables",
                Unit = "kg",
                PriceEtb = 60m,
                StockQuantity = 40,
                IsActive = true,
                CreatedUtc = now,
                UpdatedUtc = now
            },
            new Product
            {
                Id = Guid.Parse("40000000-0000-0000-0000-000000000004"),
                FarmerId = liya.Id,
                Name = "White teff",
                Description = "Cleaned white teff ready for milling.",
                Category = "Grains",
                Unit = "kg",
                PriceEtb = 140m,
                StockQuantity = 30,
                IsActive = true,
                CreatedUtc = now,
                UpdatedUtc = now
            },
            new Product
            {
                Id = Guid.Parse("40000000-0000-0000-0000-000000000005"),
                FarmerId = mekdes.Id,
                Name = "Farm eggs",
                Description = "Free-range eggs collected daily in Sululta.",
                Category = "Eggs",
                Unit = "piece",
                PriceEtb = 18m,
                StockQuantity = 60,
                IsActive = true,
                CreatedUtc = now,
                UpdatedUtc = now
            },
            new Product
            {
                Id = Guid.Parse("40000000-0000-0000-0000-000000000006"),
                FarmerId = mekdes.Id,
                Name = "Fresh bananas",
                Description = "Sweet ripe bananas sold by the bunch.",
                Category = "Fruit",
                Unit = "bunch",
                PriceEtb = 110m,
                StockQuantity = 15,
                IsActive = true,
                CreatedUtc = now,
                UpdatedUtc = now
            });

        await db.SaveChangesAsync();
    }
}
