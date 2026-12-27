using FarmersMarket.Api.Data;
using FarmersMarket.Api.DTOs.ProductDTOs;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using FarmersMarket.Api.Validation;
using Microsoft.EntityFrameworkCore;

namespace FarmersMarket.Api.Repositories.Implementations;

public class ProductRepository : IProductRepository
{
    private readonly AppDbContext _db;

    public ProductRepository(AppDbContext db)
    {
        _db = db;
    }

    public async Task<(List<Product> Items, int TotalCount)> QueryAsync(
        ProductQueryDto query,
        Guid? farmerId,
        bool activeOnly)
    {
        var (page, pageSize) = QueryHelper.NormalizePaging(query.Page, query.PageSize);

        var products = _db.Products.AsNoTracking().AsQueryable();

        if (farmerId.HasValue)
        {
            products = products.Where(p => p.FarmerId == farmerId.Value);
        }

        if (activeOnly)
        {
            products = products.Where(p => p.IsActive);
        }
        else if (query.IsActive.HasValue)
        {
            products = products.Where(p => p.IsActive == query.IsActive.Value);
        }
        else if (!string.IsNullOrWhiteSpace(query.Status))
        {
            var status = query.Status.Trim().ToLowerInvariant();
            if (status == "active")
            {
                products = products.Where(p => p.IsActive);
            }
            else if (status == "inactive")
            {
                products = products.Where(p => !p.IsActive);
            }
        }

        if (!string.IsNullOrWhiteSpace(query.Category))
        {
            var category = query.Category.Trim().ToLowerInvariant();
            products = products.Where(p => p.Category.ToLower() == category);
        }

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var term = query.Search.Trim().ToLowerInvariant();
            products = products.Where(p =>
                p.Name.ToLower().Contains(term) ||
                p.Description.ToLower().Contains(term) ||
                p.Category.ToLower().Contains(term));
        }

        var totalCount = await products.CountAsync();

        var items = await products
            .OrderByDescending(p => p.CreatedUtc)
            .ThenBy(p => p.Name)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, totalCount);
    }

    public Task<Product?> GetByIdAsync(Guid id)
    {
        return _db.Products.FirstOrDefaultAsync(p => p.Id == id);
    }

    public Task<List<Product>> GetByIdsAsync(IEnumerable<Guid> ids)
    {
        var idList = ids.Distinct().ToList();
        return _db.Products
            .AsNoTracking()
            .Where(p => idList.Contains(p.Id))
            .ToListAsync();
    }

    public async Task AddAsync(Product product)
    {
        _db.Products.Add(product);
        await _db.SaveChangesAsync();
    }

    public async Task UpdateAsync(Product product)
    {
        _db.Products.Update(product);
        await _db.SaveChangesAsync();
    }

    public async Task<bool> TryDecrementStockAsync(
        Guid productId,
        int quantity,
        DateTime updatedUtc)
    {
        var affected = await _db.Products
            .Where(p => p.Id == productId && p.IsActive && p.StockQuantity >= quantity)
            .ExecuteUpdateAsync(s => s
                .SetProperty(p => p.StockQuantity, p => p.StockQuantity - quantity)
                .SetProperty(p => p.UpdatedUtc, updatedUtc));

        return affected == 1;
    }

    public async Task IncrementStockAsync(
        Guid productId,
        int quantity,
        DateTime updatedUtc)
    {
        await _db.Products
            .Where(p => p.Id == productId)
            .ExecuteUpdateAsync(s => s
                .SetProperty(p => p.StockQuantity, p => p.StockQuantity + quantity)
                .SetProperty(p => p.UpdatedUtc, updatedUtc));
    }
}
