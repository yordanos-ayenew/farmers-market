using System.Security.Claims;
using FarmersMarket.Api.DTOs.Common;
using FarmersMarket.Api.DTOs.OrderDTOs;
using FarmersMarket.Api.Services.Interfaces;
using FarmersMarket.Api.Validation;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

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

    [Authorize(Roles = "Customer")]
    [HttpPost]
    public async Task<ActionResult<OrderResponseDto>> CreateOrder(
        [FromBody] CreateOrderRequestDto request)
    {
        var customerId = GetCurrentUserId();
        var order = await _orderService.CreateOrderAsync(customerId, request);

        return CreatedAtAction(nameof(GetOrderById), new { id = order.Id }, order);
    }

    [Authorize(Roles = "Customer,Farmer")]
    [HttpGet]
    public async Task<ActionResult<PageResponseDto<OrderResponseDto>>> GetOrders(
        [FromQuery] OrderQueryDto query)
    {
        var userId = GetCurrentUserId();
        var result = User.IsInRole("Farmer")
            ? await _orderService.GetFarmerOrdersAsync(userId, query)
            : await _orderService.GetCustomerOrdersAsync(userId, query);

        return Ok(result);
    }

    [Authorize(Roles = "Customer")]
    [HttpGet("/api/v1/me/orders")]
    public async Task<ActionResult<PageResponseDto<OrderResponseDto>>> GetMyOrders(
        [FromQuery] OrderQueryDto query)
    {
        var customerId = GetCurrentUserId();
        var result = await _orderService.GetCustomerOrdersAsync(customerId, query);
        return Ok(result);
    }

    [Authorize(Roles = "Farmer")]
    [HttpGet("/api/v1/farmer/orders")]
    public async Task<ActionResult<PageResponseDto<OrderResponseDto>>> GetFarmerOrders(
        [FromQuery] OrderQueryDto query)
    {
        var farmerId = GetCurrentUserId();
        var result = await _orderService.GetFarmerOrdersAsync(farmerId, query);
        return Ok(result);
    }

    [Authorize(Roles = "Customer,Farmer,Admin")]
    [HttpGet("{id:guid}")]
    public async Task<ActionResult<OrderResponseDto>> GetOrderById(Guid id)
    {
        var userId = GetCurrentUserId();
        var isAdmin = User.IsInRole("Admin");

        var order = await _orderService.GetOrderByIdAsync(userId, isAdmin, id);
        return Ok(order);
    }

    [Authorize(Roles = "Farmer")]
    [HttpPatch("{id:guid}/confirm")]
    public async Task<ActionResult<OrderResponseDto>> ConfirmOrder(Guid id)
    {
        var farmerId = GetCurrentUserId();
        var order = await _orderService.ConfirmOrderAsync(farmerId, id);
        return Ok(order);
    }

    [Authorize(Roles = "Farmer")]
    [HttpPatch("{id:guid}/complete")]
    public async Task<ActionResult<OrderResponseDto>> CompleteOrder(Guid id)
    {
        var farmerId = GetCurrentUserId();
        var order = await _orderService.CompleteOrderAsync(farmerId, id);
        return Ok(order);
    }

    [Authorize(Roles = "Customer,Farmer")]
    [HttpPatch("{id:guid}/cancel")]
    public async Task<ActionResult<OrderResponseDto>> CancelOrder(Guid id)
    {
        var userId = GetCurrentUserId();
        var order = await _orderService.CancelOrderAsync(userId, id);
        return Ok(order);
    }

    private Guid GetCurrentUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!Guid.TryParse(userId, out var id))
        {
            throw new AppException(
                StatusCodes.Status401Unauthorized,
                ErrorCodes.InvalidCredentials,
                "Invalid user identity.");
        }

        return id;
    }
}
