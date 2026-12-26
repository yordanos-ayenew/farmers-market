using FarmersMarket.Api.DTOs.OrderDTOs;

namespace FarmersMarket.Api.Services.OrderServices;

public interface IOrderService
{
    // Task<OrderResponseDto> CreateOrderAsync(
    //     Guid customerId,
    //     CreateOrderRequestDto request
    // );
    //* will implement later, after getting product model and services 

    Task<List<OrderResponseDto>> GetCustomerOrdersAsync(
        Guid customerId
    );

    Task<OrderResponseDto?> GetCustomerOrderByIdAsync(
        Guid customerId,
        Guid orderId
    );

    Task<List<OrderResponseDto>> GetFarmerOrdersAsync(
        Guid farmerId
    );

    Task<OrderResponseDto> ConfirmOrderAsync(
        Guid farmerId,
        Guid orderId
    );

    Task<OrderResponseDto> CompleteOrderAsync(
        Guid farmerId,
        Guid orderId
    );

    Task<OrderResponseDto> CancelOrderAsync(
        Guid requestingUserId,
        Guid orderId
    );
}