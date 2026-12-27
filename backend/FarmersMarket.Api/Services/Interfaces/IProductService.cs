using FarmersMarket.Api.DTOs.ProductDTOs;

namespace FarmersMarket.Api.Services.Interfaces;

public interface IProductService
{
    Task<IEnumerable<ProductResponseDto>> GetAllAsync();

    Task<ProductResponseDto?> GetByIdAsync(Guid id);

    Task<IEnumerable<ProductResponseDto>> GetByFarmerIdAsync(Guid farmerId);

    Task<ProductResponseDto> CreateAsync(
        Guid farmerId,
        CreateProductRequestDto request);

    Task<ProductResponseDto> UpdateAsync(
        Guid productId,
        Guid userId,
        bool isAdmin,
        UpdateProductRequestDto request);

    Task DeleteAsync(Guid productId, Guid userId, bool isAdmin);
}