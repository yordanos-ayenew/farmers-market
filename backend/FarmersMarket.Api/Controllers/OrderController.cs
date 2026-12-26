using Microsoft.AspNetCore.Mvc;
using FarmersMarket.Api.Services.OrderServices;
using FarmersMarket.Api.DTOs.OrderDTOs;

namespace FarmersMarket.Api.Controllers;

[ApiController]
[Route("api/v1/orders")]
public class OrdersController : ControllerBase
{
    private readonly IOrderService _orderService;

    public OrdersController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    // GET: api/v1/orders/{id}
    [HttpGet("{id:guid}")]
    public async Task<ActionResult<OrderResponseDto>> GetOrderById(
        Guid id,
        [FromQuery] Guid customerId
    )
    {
        var order = await _orderService.GetCustomerOrderByIdAsync(
            customerId,
            id
        );

        if (order is null)
        {
            return NotFound();
        }

        return Ok(order);
    }

    // GET: api/v1/me/orders
    [HttpGet("/api/v1/me/orders")]
    public async Task<ActionResult<List<OrderResponseDto>>> GetMyOrders(
        [FromQuery] Guid customerId
    )
    {
        var orders = await _orderService.GetCustomerOrdersAsync(customerId);

        return Ok(orders);
    }

    // GET: api/v1/farmer/orders
    [HttpGet("/api/v1/farmer/orders")]
    public async Task<ActionResult<List<OrderResponseDto>>> GetFarmerOrders(
        [FromQuery] Guid farmerId
    )
    {
        var orders = await _orderService.GetFarmerOrdersAsync(farmerId);

        return Ok(orders);
    }

    // PATCH: api/v1/orders/{id}/confirm
    [HttpPatch("{id:guid}/confirm")]
    public async Task<ActionResult<OrderResponseDto>> ConfirmOrder(
        Guid id,
        [FromQuery] Guid farmerId
    )
    {
        var order = await _orderService.ConfirmOrderAsync(farmerId, id);

        return Ok(order);
    }

    // PATCH: api/v1/orders/{id}/complete
    [HttpPatch("{id:guid}/complete")]
    public async Task<ActionResult<OrderResponseDto>> CompleteOrder(
        Guid id,
        [FromQuery] Guid farmerId
    )
    {
        var order = await _orderService.CompleteOrderAsync(farmerId, id);

        return Ok(order);
    }

    // PATCH: api/v1/orders/{id}/cancel
    [HttpPatch("{id:guid}/cancel")]
    public async Task<ActionResult<OrderResponseDto>> CancelOrder(
        Guid id,
        [FromQuery] Guid requestingUserId
    )
    {
        var order = await _orderService.CancelOrderAsync(requestingUserId, id);

        return Ok(order);
    }

    // POST: api/v1/orders
    // TODO: Implement after Product API integration.
    /*
    [HttpPost]
    public async Task<ActionResult<OrderResponseDto>> CreateOrder(
        [FromQuery] Guid customerId,
        [FromBody] CreateOrderRequestDto request
    )
    {
        var order = await _orderService.CreateOrderAsync(customerId, request);

        return CreatedAtAction(
            nameof(GetOrderById),
            new { id = order.Id, customerId },
            order
        );
    }
*/
}