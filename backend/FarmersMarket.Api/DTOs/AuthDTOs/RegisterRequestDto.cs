using System.ComponentModel.DataAnnotations;
using FarmersMarket.Api.Models;

namespace FarmersMarket.Api.DTOs.AuthDTOs;

public class RegisterRequestDto
{
    [Required]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MinLength(8)]
    public string Password { get; set; } = string.Empty;

    [Required]
    public UserRole Role { get; set; }
}