using FarmersMarket.Api.Data;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;

namespace FarmersMarket.Api.Repositories.Implementations;

public class UserRepository : IUserRepository
{
    private readonly InMemoryDataStore _store;

    public UserRepository(InMemoryDataStore store)
    {
        _store = store;
    }

    public Task<User?> GetByIdAsync(Guid id)
    {
        var user = _store.Users.FirstOrDefault(u => u.Id == id);

        return Task.FromResult(user);
    }

    public Task<User?> GetByEmailAsync(string email)
    {
        var user = _store.Users.FirstOrDefault(
            u => u.Email.Equals(email, StringComparison.OrdinalIgnoreCase));

        return Task.FromResult(user);
    }

    public Task AddAsync(User user)
    {
        _store.Users.Add(user);

        return Task.CompletedTask;
    }
}