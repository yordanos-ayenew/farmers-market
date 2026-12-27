namespace FarmersMarket.Api.Models;

public class User
{
    public Guid Id { get; set; } = Guid.NewGuid();

    public string FullName { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public string PasswordHash { get; set; } = string.Empty;

    public UserRole Role { get; set; }

    public string? Location { get; set; }

    public DateTime CreatedUtc { get; set; } = DateTime.UtcNow;
}