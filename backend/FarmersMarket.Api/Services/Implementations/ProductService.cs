using FarmersMarket.Api.DTOs.Common;
using FarmersMarket.Api.DTOs.ProductDTOs;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using FarmersMarket.Api.Services.Interfaces;
using FarmersMarket.Api.Validation;

namespace FarmersMarket.Api.Services.Implementations;

public class ProductService : IProductService
{
    private readonly IProductRepository _productRepository;

    public ProductService(IProductRepository productRepository)
    {
        _productRepository = productRepository;
    }

    public async Task<PageResponseDto<ProductResponseDto>> GetProductsAsync(
        ProductQueryDto query,
        Guid? farmerId,
        bool activeOnly)
    {
        var (page, pageSize) = QueryHelper.NormalizePaging(query.Page, query.PageSize);
        var (items, totalCount) = await _productRepository.QueryAsync(query, farmerId, activeOnly);

        return PageResponseDto<ProductResponseDto>.Create(
            items.Select(MapToResponse).ToList(),
            page,
            pageSize,
            totalCount);
    }

    public async Task<ProductResponseDto> GetByIdAsync(
        Guid id,
        Guid? currentUserId,
        bool isAdmin)
    {
        var product = await _productRepository.GetByIdAsync(id);

        if (product is null)
        {
            throw new AppException(
                StatusCodes.Status404NotFound,
                ErrorCodes.ProductNotFound,
                "Product not found.");
        }

        if (!product.IsActive && !isAdmin && product.FarmerId != currentUserId)
        {
            throw new AppException(
                StatusCodes.Status404NotFound,
                ErrorCodes.ProductNotFound,
                "Product not found.");
        }

        return MapToResponse(product);
    }

    public async Task<ProductResponseDto> CreateAsync(
        Guid farmerId,
        CreateProductRequestDto request)
    {
        var now = DateTime.UtcNow;

        var product = new Product
        {
            Id = Guid.NewGuid(),
            FarmerId = farmerId,
            Name = request.Name.Trim(),
            Description = request.Description?.Trim() ?? string.Empty,
            Category = request.Category.Trim(),
            Unit = request.Unit.Trim(),
            PriceEtb = request.PriceEtb,
            StockQuantity = request.StockQuantity,
            ImageUrl = string.IsNullOrWhiteSpace(request.ImageUrl) ? null : request.ImageUrl.Trim(),
            IsActive = request.IsActive,
            CreatedUtc = now,
            UpdatedUtc = now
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
        {
            throw new AppException(
                StatusCodes.Status404NotFound,
                ErrorCodes.ProductNotFound,
                "Product not found.");
        }

        if (!isAdmin && product.FarmerId != userId)
        {
            throw new AppException(
                StatusCodes.Status403Forbidden,
                ErrorCodes.ForbiddenResource,
                "You cannot update another farmer's product.");
        }

        product.Name = request.Name.Trim();
        product.Description = request.Description?.Trim() ?? string.Empty;
        product.Category = request.Category.Trim();
        product.Unit = request.Unit.Trim();
        product.PriceEtb = request.PriceEtb;
        product.StockQuantity = request.StockQuantity;
        product.ImageUrl = string.IsNullOrWhiteSpace(request.ImageUrl) ? null : request.ImageUrl.Trim();
        product.IsActive = request.IsActive;
        product.UpdatedUtc = DateTime.UtcNow;

        await _productRepository.UpdateAsync(product);

        return MapToResponse(product);
    }

    public async Task DeactivateAsync(
        Guid productId,
        Guid userId,
        bool isAdmin)
    {
        var product = await _productRepository.GetByIdAsync(productId);

        if (product is null)
        {
            throw new AppException(
                StatusCodes.Status404NotFound,
                ErrorCodes.ProductNotFound,
                "Product not found.");
        }

        if (!isAdmin && product.FarmerId != userId)
        {
            throw new AppException(
                StatusCodes.Status403Forbidden,
                ErrorCodes.ForbiddenResource,
                "You cannot deactivate another farmer's product.");
        }

        product.IsActive = false;
        product.UpdatedUtc = DateTime.UtcNow;

        await _productRepository.UpdateAsync(product);
    }

    private static ProductResponseDto MapToResponse(Product product)
    {
        return new ProductResponseDto
        {
            Id = product.Id,
            FarmerId = product.FarmerId,
            Name = product.Name,
            Description = product.Description,
            Category = product.Category,
            Unit = product.Unit,
            PriceEtb = product.PriceEtb,
            StockQuantity = product.StockQuantity,
            ImageUrl = product.ImageUrl,
            IsActive = product.IsActive,
            CreatedUtc = product.CreatedUtc,
            UpdatedUtc = product.UpdatedUtc
        };
    }
}
