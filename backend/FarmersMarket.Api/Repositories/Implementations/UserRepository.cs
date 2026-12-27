using FarmersMarket.Api.Data;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace FarmersMarket.Api.Repositories.Implementations;

public class UserRepository : IUserRepository
{
    private readonly AppDbContext _db;

    public UserRepository(AppDbContext db)
    {
        _db = db;
    }

    public Task<User?> GetByIdAsync(Guid id)
    {
        return _db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Id == id);
    }

    public Task<User?> GetByEmailAsync(string email)
    {
        var normalized = email.Trim().ToLowerInvariant();
        return _db.Users.AsNoTracking().FirstOrDefaultAsync(u => u.Email == normalized);
    }

    public Task<Dictionary<Guid, User>> GetByIdsAsync(IEnumerable<Guid> ids)
    {
        var idList = ids.Distinct().ToList();
        return _db.Users
            .AsNoTracking()
            .Where(u => idList.Contains(u.Id))
            .ToDictionaryAsync(u => u.Id);
    }

    public async Task AddAsync(User user)
    {
        _db.Users.Add(user);
        await _db.SaveChangesAsync();
    }
}
