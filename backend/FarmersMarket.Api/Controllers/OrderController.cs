using Microsoft.AspNetCore.Mvc;
using FarmersMarket.Api.Services.Interfaces;
using FarmersMarket.Api.DTOs.OrderDTOs;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace FarmersMarket.Api.Controllers;

[ApiController]
[Route("api/v1/orders")]
public class OrderController : ControllerBase
{
    private readonly IOrderService _orderService;

    public OrderController(IOrderService orderService)
    {
        _orderService = orderService;
    }

    private Guid GetCurrentUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (!Guid.TryParse(userId, out var id))
        {
            throw new UnauthorizedAccessException(
                "Invalid user identity."
            );
        }

        return id;
    }

    // POST: api/v1/orders
    [Authorize(Roles = "Customer")]
    [HttpPost]
    public async Task<ActionResult<OrderResponseDto>> CreateOrder(
        [FromBody] CreateOrderRequestDto request
    )
    {
        var customerId = GetCurrentUserId();

        var order = await _orderService.CreateOrderAsync(
            customerId,
            request
        );

        return CreatedAtAction(
            nameof(GetOrderById),
            new { id = order.Id },
            order
        );
    }

    // GET: api/v1/orders/{id}
    [Authorize(Roles = "Customer")]
    [HttpGet("{id:guid}")]
    public async Task<ActionResult<OrderResponseDto>> GetOrderById(
        Guid id
    )
    {
        var requestingUserId = GetCurrentUserId();

        var order = await _orderService.GetOrderByIdAsync(
            requestingUserId,
            id
        );

        if (order is null)
        {
            return NotFound();
        }

        return Ok(order);
    }

    // GET: api/v1/me/orders
    [Authorize(Roles = "Customer")]
    [HttpGet("/api/v1/me/orders")]
    public async Task<ActionResult<List<OrderResponseDto>>> GetMyOrders()
    {
        var customerId = GetCurrentUserId();

        var orders = await _orderService.GetCustomerOrdersAsync(customerId);

        return Ok(orders);
    }

    // GET: api/v1/farmer/orders
    [Authorize(Roles = "Farmer")]
    [HttpGet("/api/v1/farmer/orders")]
    public async Task<ActionResult<List<OrderResponseDto>>> GetFarmerOrders()
    {
        var farmerId = GetCurrentUserId();

        var orders = await _orderService.GetFarmerOrdersAsync(farmerId);

        return Ok(orders);
    }

    // PATCH: api/v1/orders/{id}/confirm
    [Authorize(Roles = "Farmer")]
    [HttpPatch("{id:guid}/confirm")]
    public async Task<ActionResult<OrderResponseDto>> ConfirmOrder(Guid id)
    {
        var farmerId = GetCurrentUserId();

        var order = await _orderService.ConfirmOrderAsync(farmerId, id);

        return Ok(order);
    }

    // PATCH: api/v1/orders/{id}/complete
    [Authorize(Roles = "Farmer")]
    [HttpPatch("{id:guid}/complete")]
    public async Task<ActionResult<OrderResponseDto>> CompleteOrder(Guid id)
    {
        var farmerId = GetCurrentUserId();

        var order = await _orderService.CompleteOrderAsync(farmerId, id);

        return Ok(order);
    }

    // PATCH: api/v1/orders/{id}/cancel
    [Authorize(Roles = "Customer,Farmer")]
    [HttpPatch("{id:guid}/cancel")]
    public async Task<ActionResult<OrderResponseDto>> CancelOrder(Guid id)
    {
        var requestingUserId = GetCurrentUserId();

        var order = await _orderService.CancelOrderAsync(
            requestingUserId,
            id
        );

        return Ok(order);
    }
}