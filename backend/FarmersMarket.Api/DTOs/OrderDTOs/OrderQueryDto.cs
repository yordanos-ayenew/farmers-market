namespace FarmersMarket.Api.DTOs.OrderDTOs;

public class OrderQueryDto
{
    public string? Search { get; set; }

    public string? Status { get; set; }

    public int Page { get; set; } = 1;

    public int PageSize { get; set; } = 20;
}
