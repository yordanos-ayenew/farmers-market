namespace FarmersMarket.Api.DTOs.OrderDtos;

public class CreateOrderRequestDto
{
    public List<CreateOrderItemRequestDto> Items { get; set; } = new();
}