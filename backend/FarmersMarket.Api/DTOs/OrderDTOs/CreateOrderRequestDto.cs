namespace FarmersMarket.Api.DTOs.OrderDTOs;

public class CreateOrderRequestDto
{
    public List<CreateOrderItemRequestDto> Items { get; set; } = new();
}