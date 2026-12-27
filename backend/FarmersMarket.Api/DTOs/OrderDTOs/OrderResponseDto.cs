using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.DTOs.OrderDTOs;

public class OrderResponseDto
{
    public Guid Id { get; set; }

    public string Reference { get; set; } = string.Empty;

    public Guid CustomerId { get; set; }

    public string CustomerName { get; set; } = string.Empty;

    public string? CustomerContact { get; set; }

    public Guid FarmerId { get; set; }

    public string? FarmName { get; set; }

    public string? PickupArea { get; set; }

    public string? PickupTiming { get; set; }

    public string? PaymentNote { get; set; }

    public OrderStatus Status { get; set; }

    public decimal TotalAmountEtb { get; set; }

    public DateTime CreatedUtc { get; set; }

    public DateTime UpdatedUtc { get; set; }

    public List<OrderItemResponseDto> Items { get; set; } = [];
}
