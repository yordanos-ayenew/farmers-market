namespace FarmersMarket.Api.DTOs.OrderDTOs;

public class OrderItemResponseDto
{
    public Guid Id { get; set; }

    public Guid ProductId { get; set; }

    public string ProductNameSnapshot { get; set; } = string.Empty;

    public string Unit { get; set; } = "kg";

    public decimal UnitPriceEtb { get; set; }

    public int Quantity { get; set; }

    public decimal LineTotalEtb { get; set; }
}
