using FarmersMarket.Api.DTOs.ProductDTOs;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using FarmersMarket.Api.Services.Interfaces;

namespace FarmersMarket.Api.Services.Implementations;

public class ProductService : IProductService
{
    private readonly IProductRepository _productRepository;

    public ProductService(IProductRepository productRepository)
    {
        _productRepository = productRepository;
    }

    public async Task<IEnumerable<ProductResponseDto>> GetAllAsync()
    {
        var products = await _productRepository.GetAllAsync();

        return products
            .Where(p => p.IsActive)
            .Select(MapToResponse);
    }

    public async Task<ProductResponseDto?> GetByIdAsync(Guid id)
    {
        var product = await _productRepository.GetByIdAsync(id);

        if (product is null || !product.IsActive)
            return null;

        return MapToResponse(product);
    }

    public async Task<IEnumerable<ProductResponseDto>> GetByFarmerIdAsync(
        Guid farmerId)
    {
        var products = await _productRepository.GetByFarmerIdAsync(farmerId);

        return products.Select(MapToResponse);
    }

    public async Task<ProductResponseDto> CreateAsync(
        Guid farmerId,
        CreateProductRequestDto request)
    {
        var product = new Product
        {
            FarmerId = farmerId,
            Name = request.Name.Trim(),
            Description = request.Description.Trim(),
            PriceEtb = request.PriceEtb,
            StockQuantity = request.StockQuantity,
            Category = request.Category.Trim(),
            ImageUrl = request.ImageUrl,
            IsActive = true
        };

        await _productRepository.AddAsync(product);

        return MapToResponse(product);
    }

    public async Task<ProductResponseDto> UpdateAsync(
        Guid productId,
        Guid userId,
        bool isAdmin,
        UpdateProductRequestDto request)
    {
        var product = await _productRepository.GetByIdAsync(productId);

        if (product is null)
            throw new KeyNotFoundException("Product not found.");

        if (!isAdmin && product.FarmerId != userId)
            throw new UnauthorizedAccessException(
                "You cannot update another farmer's product.");

        product.Name = request.Name.Trim();
        product.Description = request.Description.Trim();
        product.PriceEtb = request.PriceEtb;
        product.StockQuantity = request.StockQuantity;
        product.Category = request.Category.Trim();
        product.ImageUrl = request.ImageUrl;
        product.IsActive = request.IsActive;
        product.UpdatedUtc = DateTime.UtcNow;

        await _productRepository.UpdateAsync(product);

        return MapToResponse(product);
    }

    public async Task DeleteAsync(
        Guid productId,
        Guid userId,
        bool isAdmin)
    {
        var product = await _productRepository.GetByIdAsync(productId);

        if (product is null)
            throw new KeyNotFoundException("Product not found.");

        if (!isAdmin && product.FarmerId != userId)
            throw new UnauthorizedAccessException(
                "You cannot delete another farmer's product.");

        await _productRepository.DeleteAsync(productId);
    }

    private static ProductResponseDto MapToResponse(Product product)
    {
        return new ProductResponseDto
        {
            Id = product.Id,
            FarmerId = product.FarmerId,
            Name = product.Name,
            Description = product.Description,
            PriceEtb = product.PriceEtb,
            StockQuantity = product.StockQuantity,
            Category = product.Category,
            ImageUrl = product.ImageUrl,
            IsActive = product.IsActive,
            CreatedUtc = product.CreatedUtc,
            UpdatedUtc = product.UpdatedUtc
        };
    }
}