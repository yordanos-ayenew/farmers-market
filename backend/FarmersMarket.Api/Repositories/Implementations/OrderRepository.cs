using FarmersMarket.Api.Data;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;

namespace FarmersMarket.Api.Repositories.Implementations;

public class OrderRepository : IOrderRepository
{
    private readonly OrderDataStore _dataStore;

    public OrderRepository(OrderDataStore dataStore)
    {
        _dataStore = dataStore;
    }

    public Task<Order?> GetByIdAsync(Guid id)
    {
        var order = _dataStore.Orders
            .FirstOrDefault(order => order.Id == id);

        return Task.FromResult(order);
    }

    public Task<IEnumerable<Order>> GetByCustomerIdAsync(Guid customerId)
    {
        var orders = _dataStore.Orders
            .Where(order => order.CustomerId == customerId)
            .ToList();

        return Task.FromResult<IEnumerable<Order>>(orders);
    }

    public Task<IEnumerable<Order>> GetByFarmerIdAsync(Guid farmerId)
    {
        var orders = _dataStore.Orders
            .Where(order => order.FarmerId == farmerId)
            .ToList();

        return Task.FromResult<IEnumerable<Order>>(orders);
    }

    public Task AddAsync(Order order)
    {
        _dataStore.Orders.Add(order);

        return Task.CompletedTask;
    }

    public Task UpdateAsync(Order order)
    {
        var index = _dataStore.Orders
            .FindIndex(existing => existing.Id == order.Id);

        if (index >= 0)
        {
            _dataStore.Orders[index] = order;
        }

        return Task.CompletedTask;
    }
}