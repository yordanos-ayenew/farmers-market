namespace FarmersMarket.Api.DTOs.OrderDTOs;

public class CreateOrderItemRequestDto
{
    public Guid ProductId { get; set; }

    public int Quantity { get; set; }
}