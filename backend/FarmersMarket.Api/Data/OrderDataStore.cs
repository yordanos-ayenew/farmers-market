using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.Data;

public class OrderDataStore
{
    public List<Order> Orders { get; } = new()
    {
        new Order
        {
            Id = Guid.Parse("11111111-1111-1111-1111-111111111111"),
            CustomerId = Guid.Parse("aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"),
            FarmerId = Guid.Parse("bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb"),
            Status = OrderStatus.Pending,
            TotalAmountEtb = 250,
            CreatedUtc = DateTime.UtcNow,
            UpdatedUtc = DateTime.UtcNow,
            Items = new List<OrderItem>
            {
                new OrderItem
                {
                    Id = Guid.Parse("22222222-2222-2222-2222-222222222222"),
                    ProductId = Guid.Parse("cccccccc-cccc-cccc-cccc-cccccccccccc"),
                    ProductNameSnapshot = "Tomatoes",
                    UnitPriceEtb = 50,
                    Quantity = 5,
                    LineTotalEtb = 250
                }
            }
        }
    };
}