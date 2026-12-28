using System.ComponentModel.DataAnnotations;

namespace FarmersMarket.Api.DTOs.AuthDTOs;

public class LoginRequestDto
{
    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    public string Password { get; set; } = string.Empty;
}