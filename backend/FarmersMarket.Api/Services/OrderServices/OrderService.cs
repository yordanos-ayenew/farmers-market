using FarmersMarket.Api.Data;
using FarmersMarket.Api.DTOs.OrderDTOs;
using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.Services.OrderServices;

public class OrderService : IOrderService
{
    // Gives the service access to our temporary in-memory order data.
    private readonly OrderDataStore _dataStore;

    // Constructor injection
    public OrderService(OrderDataStore dataStore)
    {
        _dataStore = dataStore;
    }

    // Retrieves all orders belonging to a specific customer.
    public Task<List<OrderResponseDto>> GetCustomerOrdersAsync(
        Guid customerId
    )
    {
        var orders = _dataStore.Orders
            .Where(order => order.CustomerId == customerId)
            .Select(MapToOrderResponseDto)
            .ToList();

        return Task.FromResult(orders);
    }

    // Retrieves one order, but only if it belongs to the specified customer.
    public Task<OrderResponseDto?> GetCustomerOrderByIdAsync(
        Guid customerId,
        Guid orderId
    )
    {
        var order = _dataStore.Orders.FirstOrDefault(
            order => order.Id == orderId &&
                     order.CustomerId == customerId
        );

        // Return null when the order doesn't exist or doesn't belong
        // to this customer.
        var response = order is null
            ? null
            : MapToOrderResponseDto(order);

        return Task.FromResult(response);
    }

    // Retrieves all orders assigned to a specific farmer.
    public Task<List<OrderResponseDto>> GetFarmerOrdersAsync(
        Guid farmerId
    )
    {
        var orders = _dataStore.Orders
            .Where(order => order.FarmerId == farmerId)
            .Select(MapToOrderResponseDto)
            .ToList();

        return Task.FromResult(orders);
    }

    // Allows the assigned farmer to confirm a pending order.
    public Task<OrderResponseDto> ConfirmOrderAsync(
        Guid farmerId,
        Guid orderId
    )
    {
        // Find the order using its ID.
        var order = _dataStore.Orders.FirstOrDefault(
            order => order.Id == orderId
        );

        // Check whether the order exists.
        if (order is null)
        {
            throw new KeyNotFoundException("Order not found.");
        }

        // Verify that this farmer owns the order.
        if (order.FarmerId != farmerId)
        {
            throw new UnauthorizedAccessException(
                "You are not authorized to confirm this order."
            );
        }

        // Only Pending orders can be confirmed.
        if (order.Status != OrderStatus.Pending)
        {
            throw new InvalidOperationException(
                "Only pending orders can be confirmed."
            );
        }

        // Update the order status.
        order.Status = OrderStatus.Confirmed;
        order.UpdatedUtc = DateTime.UtcNow;

        // Return the updated order as a response DTO.
        return Task.FromResult(MapToOrderResponseDto(order));
    }

    // Allows the assigned farmer to complete a confirmed order.
    public Task<OrderResponseDto> CompleteOrderAsync(
        Guid farmerId,
        Guid orderId
    )
    {
        // Find the order using its ID.
        var order = _dataStore.Orders.FirstOrDefault(
            order => order.Id == orderId
        );

        // Check whether the order exists.
        if (order is null)
        {
            throw new KeyNotFoundException("Order not found.");
        }

        // Verify that this farmer owns the order.
        if (order.FarmerId != farmerId)
        {
            throw new UnauthorizedAccessException(
                "You are not authorized to complete this order."
            );
        }

        // Only Confirmed orders can be completed.
        if (order.Status != OrderStatus.Confirmed)
        {
            throw new InvalidOperationException(
                "Only confirmed orders can be completed."
            );
        }

        // Update the order status.
        order.Status = OrderStatus.Completed;
        order.UpdatedUtc = DateTime.UtcNow;

        // Return the updated order as a response DTO.
        return Task.FromResult(MapToOrderResponseDto(order));
    }

    // Allows the customer or assigned farmer to cancel an eligible order.
    public Task<OrderResponseDto> CancelOrderAsync(
        Guid requestingUserId,
        Guid orderId
    )
    {
        // Find the order.
        var order = _dataStore.Orders.FirstOrDefault(
            order => order.Id == orderId
        );

        if (order is null)
        {
            throw new KeyNotFoundException("Order not found.");
        }

        // Only the customer who placed the order or its assigned farmer
        // can cancel it.
        if (order.CustomerId != requestingUserId &&
            order.FarmerId != requestingUserId)
        {
            throw new UnauthorizedAccessException(
                "You are not authorized to cancel this order."
            );
        }

        // Only Pending and Confirmed orders can be cancelled.
        if (order.Status != OrderStatus.Pending &&
            order.Status != OrderStatus.Confirmed)
        {
            throw new InvalidOperationException(
                "This order cannot be cancelled."
            );
        }

        // Restore stock will be implemented when we integrate
        // with the Product service.

        order.Status = OrderStatus.Cancelled;
        order.UpdatedUtc = DateTime.UtcNow;

        return Task.FromResult(MapToOrderResponseDto(order));
    }

    // Converts our internal Order model into the DTO returned by the API.
    private static OrderResponseDto MapToOrderResponseDto(Order order)
    {
        return new OrderResponseDto
        {
            Id = order.Id,
            CustomerId = order.CustomerId,
            FarmerId = order.FarmerId,
            Status = order.Status,
            TotalAmountEtb = order.TotalAmountEtb,
            CreatedUtc = order.CreatedUtc,
            UpdatedUtc = order.UpdatedUtc,

            // Convert every OrderItem model into an OrderItemResponseDto.
            Items = order.Items.Select(item => new OrderItemResponseDto
            {
                Id = item.Id,
                ProductId = item.ProductId,
                ProductName = item.ProductNameSnapshot,
                UnitPriceEtb = item.UnitPriceEtb,
                Quantity = item.Quantity,
                LineTotalEtb = item.LineTotalEtb
            }).ToList()
        };
    }

}
