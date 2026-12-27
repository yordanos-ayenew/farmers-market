namespace FarmersMarket.Api.DTOs.OrderDTOs;
using System.ComponentModel.DataAnnotations;

public class CreateOrderItemRequestDto
{
    [Required]
    public Guid? ProductId { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "Quantity must be at least 1.")]
    public int Quantity { get; set; }
}