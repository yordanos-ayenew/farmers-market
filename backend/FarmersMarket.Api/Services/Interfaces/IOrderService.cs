using FarmersMarket.Api.DTOs.Common;
using FarmersMarket.Api.DTOs.OrderDTOs;

namespace FarmersMarket.Api.Services.Interfaces;

public interface IOrderService
{
    Task<OrderResponseDto> CreateOrderAsync(
        Guid customerId,
        CreateOrderRequestDto request);

    Task<PageResponseDto<OrderResponseDto>> GetCustomerOrdersAsync(
        Guid customerId,
        OrderQueryDto query);

    Task<PageResponseDto<OrderResponseDto>> GetFarmerOrdersAsync(
        Guid farmerId,
        OrderQueryDto query);

    Task<OrderResponseDto> GetOrderByIdAsync(
        Guid requestingUserId,
        bool isAdmin,
        Guid orderId);

    Task<OrderResponseDto> ConfirmOrderAsync(
        Guid farmerId,
        Guid orderId);

    Task<OrderResponseDto> CompleteOrderAsync(
        Guid farmerId,
        Guid orderId);

    Task<OrderResponseDto> CancelOrderAsync(
        Guid requestingUserId,
        Guid orderId);
}
