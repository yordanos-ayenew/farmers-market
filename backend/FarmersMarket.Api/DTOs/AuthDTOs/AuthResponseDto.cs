using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.DTOs.AuthDTOs;

public class AuthResponseDto
{
    public Guid UserId { get; set; }

    public string FullName { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public UserRole Role { get; set; }

    public string? Location { get; set; }

    public string Token { get; set; } = string.Empty;

    public DateTime ExpiresUtc { get; set; }
}