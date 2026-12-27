namespace FarmersMarket.Api.DTOs.ProductDTOs;

public class ProductResponseDto
{
    public Guid Id { get; set; }

    public Guid FarmerId { get; set; }

    public string Name { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public decimal PriceEtb { get; set; }

    public int StockQuantity { get; set; }

    public string Category { get; set; } = string.Empty;

    public string Unit { get; set; } = "kg";

    public string? ImageUrl { get; set; }

    public bool IsActive { get; set; }

    public DateTime CreatedUtc { get; set; }

    public DateTime UpdatedUtc { get; set; }
}