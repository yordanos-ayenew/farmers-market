using FarmersMarket.Api.DTOs.Common;
using FarmersMarket.Api.DTOs.ProductDTOs;

namespace FarmersMarket.Api.Services.Interfaces;

public interface IProductService
{
    Task<PageResponseDto<ProductResponseDto>> GetProductsAsync(
        ProductQueryDto query,
        Guid? farmerId,
        bool activeOnly);

    Task<ProductResponseDto> GetByIdAsync(
        Guid id,
        Guid? currentUserId,
        bool isAdmin);

    Task<ProductResponseDto> CreateAsync(
        Guid farmerId,
        CreateProductRequestDto request);

    Task<ProductResponseDto> UpdateAsync(
        Guid productId,
        Guid userId,
        bool isAdmin,
        UpdateProductRequestDto request);

    Task DeactivateAsync(
        Guid productId,
        Guid userId,
        bool isAdmin);
}
