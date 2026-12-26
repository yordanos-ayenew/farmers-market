using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.DTOs.OrderDtos;

public class OrderResponseDto
{
    public Guid Id { get; set; }

    public Guid CustomerId { get; set; }

    public Guid FarmerId { get; set; }

    public OrderStatus Status { get; set; }

    public decimal TotalAmountEtb { get; set; }

    public DateTime CreatedUtc { get; set; }

    public DateTime UpdatedUtc { get; set; }

    public List<OrderItemResponseDto> Items { get; set; } = new();
}