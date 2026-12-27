using FarmersMarket.Api.DTOs.ProductDTOs;
using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.Repositories.Interfaces;

public interface IProductRepository
{
    Task<(List<Product> Items, int TotalCount)> QueryAsync(
        ProductQueryDto query,
        Guid? farmerId,
        bool activeOnly);

    Task<Product?> GetByIdAsync(Guid id);

    Task<List<Product>> GetByIdsAsync(IEnumerable<Guid> ids);

    Task AddAsync(Product product);

    Task UpdateAsync(Product product);

    Task<bool> TryDecrementStockAsync(Guid productId, int quantity, DateTime updatedUtc);

    Task IncrementStockAsync(Guid productId, int quantity, DateTime updatedUtc);
}
