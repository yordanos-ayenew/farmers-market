namespace FarmersMarket.Api.DTOs.OrderDtos;

public class CreateOrderItemRequestDto
{
    public Guid ProductId { get; set; }

    public int Quantity { get; set; }
}