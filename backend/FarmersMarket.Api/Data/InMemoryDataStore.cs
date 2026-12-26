using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.Data;

public class InMemoryDataStore
{
    public List<User> Users { get; } = [];
    public List<Product> Products { get; } = [];
}