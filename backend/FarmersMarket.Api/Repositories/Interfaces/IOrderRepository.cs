using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.Repositories.Interfaces;

public interface IOrderRepository
{
    Task<Order?> GetByIdAsync(Guid id);

    Task<IEnumerable<Order>> GetByCustomerIdAsync(Guid customerId);

    Task<IEnumerable<Order>> GetByFarmerIdAsync(Guid farmerId);

    Task AddAsync(Order order);

    Task UpdateAsync(Order order);
}