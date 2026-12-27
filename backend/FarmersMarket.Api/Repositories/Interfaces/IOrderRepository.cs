using FarmersMarket.Api.DTOs.OrderDTOs;
using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.Repositories.Interfaces;

public interface IOrderRepository
{
    Task<Order?> GetByIdAsync(Guid id);

    Task<List<OrderItem>> GetItemsByOrderIdAsync(Guid orderId);

    Task<Dictionary<Guid, List<OrderItem>>> GetItemsByOrderIdsAsync(IEnumerable<Guid> orderIds);

    Task<(List<Order> Items, int TotalCount)> QueryAsync(
        OrderQueryDto query,
        Guid? customerId,
        Guid? farmerId);

    Task AddAsync(Order order, List<OrderItem> items);

    Task<bool> TryTransitionStatusAsync(
        Guid orderId,
        OrderStatus expectedStatus,
        OrderStatus newStatus,
        DateTime updatedUtc);
}
