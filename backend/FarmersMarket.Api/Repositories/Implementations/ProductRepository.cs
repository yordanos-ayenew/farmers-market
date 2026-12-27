using FarmersMarket.Api.Data;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;

namespace FarmersMarket.Api.Repositories.Implementations;

public class ProductRepository : IProductRepository
{
    private readonly InMemoryDataStore _store;

    public ProductRepository(InMemoryDataStore store)
    {
        _store = store;
    }

    public Task<IEnumerable<Product>> GetAllAsync()
    {
        return Task.FromResult<IEnumerable<Product>>(
            _store.Products.ToList());
    }

    public Task<Product?> GetByIdAsync(Guid id)
    {
        var product = _store.Products.FirstOrDefault(p => p.Id == id);

        return Task.FromResult(product);
    }

    public Task<IEnumerable<Product>> GetByFarmerIdAsync(Guid farmerId)
    {
        var products = _store.Products
            .Where(p => p.FarmerId == farmerId)
            .ToList();

        return Task.FromResult<IEnumerable<Product>>(products);
    }

    public Task AddAsync(Product product)
    {
        _store.Products.Add(product);

        return Task.CompletedTask;
    }

    public Task UpdateAsync(Product product)
    {
        var index = _store.Products.FindIndex(p => p.Id == product.Id);

        if (index >= 0)
        {
            _store.Products[index] = product;
        }

        return Task.CompletedTask;
    }

    public Task DeleteAsync(Guid id)
    {
        var product = _store.Products.FirstOrDefault(p => p.Id == id);

        if (product is not null)
        {
            _store.Products.Remove(product);
        }

        return Task.CompletedTask;
    }
}