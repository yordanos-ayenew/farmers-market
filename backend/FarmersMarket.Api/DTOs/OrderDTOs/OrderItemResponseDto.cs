namespace FarmersMarket.Api.DTOs.OrderDtos;

public class OrderItemResponseDto
{
    public Guid Id { get; set; }

    public Guid ProductId { get; set; }

    public string ProductName { get; set; } = string.Empty;

    public decimal UnitPriceEtb { get; set; }

    public int Quantity { get; set; }

    public decimal LineTotalEtb { get; set; }
}