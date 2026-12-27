using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.Repositories.Interfaces;

public interface IUserRepository
{
    Task<User?> GetByIdAsync(Guid id);

    Task<User?> GetByEmailAsync(string email);

    Task<Dictionary<Guid, User>> GetByIdsAsync(IEnumerable<Guid> ids);

    Task AddAsync(User user);
}
