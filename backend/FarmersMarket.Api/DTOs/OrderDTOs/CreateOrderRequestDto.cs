using System.ComponentModel.DataAnnotations;

namespace FarmersMarket.Api.DTOs.OrderDTOs;

public class CreateOrderRequestDto
{
    [Required(ErrorMessage = "Order items are required.")]
    [MinLength(1, ErrorMessage = "An order must contain at least one item.")]
    public List<CreateOrderItemRequestDto> Items { get; set; } = new();
}