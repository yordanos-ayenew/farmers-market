namespace FarmersMarket.Api.DTOs.ProductDTOs;

public class ProductQueryDto
{
    public string? Search { get; set; }

    public string? Category { get; set; }

    public string? Status { get; set; }

    public bool? IsActive { get; set; }

    public int Page { get; set; } = 1;

    public int PageSize { get; set; } = 20;
}
