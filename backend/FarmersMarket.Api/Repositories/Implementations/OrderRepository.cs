using FarmersMarket.Api.Data;
using FarmersMarket.Api.DTOs.OrderDTOs;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using FarmersMarket.Api.Validation;
using Microsoft.EntityFrameworkCore;

namespace FarmersMarket.Api.Repositories.Implementations;

public class OrderRepository : IOrderRepository
{
    private readonly AppDbContext _db;

    public OrderRepository(AppDbContext db)
    {
        _db = db;
    }

    public Task<Order?> GetByIdAsync(Guid id)
    {
        return _db.Orders.AsNoTracking().FirstOrDefaultAsync(o => o.Id == id);
    }

    public Task<List<OrderItem>> GetItemsByOrderIdAsync(Guid orderId)
    {
        return _db.OrderItems
            .AsNoTracking()
            .Where(i => i.OrderId == orderId)
            .OrderBy(i => i.ProductNameSnapshot)
            .ToListAsync();
    }

    public async Task<Dictionary<Guid, List<OrderItem>>> GetItemsByOrderIdsAsync(
        IEnumerable<Guid> orderIds)
    {
        var idList = orderIds.Distinct().ToList();
        var items = await _db.OrderItems
            .AsNoTracking()
            .Where(i => idList.Contains(i.OrderId))
            .OrderBy(i => i.ProductNameSnapshot)
            .ToListAsync();

        return items
            .GroupBy(i => i.OrderId)
            .ToDictionary(g => g.Key, g => g.ToList());
    }

    public async Task<(List<Order> Items, int TotalCount)> QueryAsync(
        OrderQueryDto query,
        Guid? customerId,
        Guid? farmerId)
    {
        var (page, pageSize) = QueryHelper.NormalizePaging(query.Page, query.PageSize);

        var orders = _db.Orders.AsNoTracking().AsQueryable();

        if (customerId.HasValue)
        {
            orders = orders.Where(o => o.CustomerId == customerId.Value);
        }

        if (farmerId.HasValue)
        {
            orders = orders.Where(o => o.FarmerId == farmerId.Value);
        }

        if (!string.IsNullOrWhiteSpace(query.Status) &&
            !query.Status.Equals("all", StringComparison.OrdinalIgnoreCase) &&
            Enum.TryParse<OrderStatus>(query.Status.Trim(), true, out var status))
        {
            orders = orders.Where(o => o.Status == status);
        }

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var term = query.Search.Trim().ToLowerInvariant();
            var idTerm = term.StartsWith("fm-") ? term[3..] : term;

            orders = orders.Where(o =>
                o.Id.ToString().ToLower().StartsWith(idTerm) ||
                _db.Users.Any(u => u.Id == o.CustomerId && u.FullName.ToLower().Contains(term)) ||
                _db.OrderItems.Any(i => i.OrderId == o.Id && i.ProductNameSnapshot.ToLower().Contains(term)));
        }

        var totalCount = await orders.CountAsync();

        var items = await orders
            .OrderByDescending(o => o.CreatedUtc)
            .ThenBy(o => o.Id)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (items, totalCount);
    }

    public async Task AddAsync(Order order, List<OrderItem> items)
    {
        _db.Orders.Add(order);
        _db.OrderItems.AddRange(items);
        await _db.SaveChangesAsync();
    }

    public async Task<bool> TryTransitionStatusAsync(
        Guid orderId,
        OrderStatus expectedStatus,
        OrderStatus newStatus,
        DateTime updatedUtc)
    {
        var affected = await _db.Orders
            .Where(o => o.Id == orderId && o.Status == expectedStatus)
            .ExecuteUpdateAsync(s => s
                .SetProperty(o => o.Status, newStatus)
                .SetProperty(o => o.UpdatedUtc, updatedUtc));

        return affected == 1;
    }
}
