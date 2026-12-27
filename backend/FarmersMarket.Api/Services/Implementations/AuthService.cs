using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using FarmersMarket.Api.DTOs.AuthDTOs;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using FarmersMarket.Api.Services.Interfaces;
using FarmersMarket.Api.Validation;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;

namespace FarmersMarket.Api.Services.Implementations;

public class AuthService : IAuthService
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher<User> _passwordHasher;
    private readonly IConfiguration _configuration;

    public AuthService(
        IUserRepository userRepository,
        IPasswordHasher<User> passwordHasher,
        IConfiguration configuration)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _configuration = configuration;
    }

    public async Task<AuthResponseDto> RegisterAsync(RegisterRequestDto request)
    {
        var email = request.Email.Trim().ToLowerInvariant();
        var existingUser = await _userRepository.GetByEmailAsync(email);

        if (existingUser is not null)
        {
            throw new AppException(
                StatusCodes.Status409Conflict,
                ErrorCodes.DuplicateAccount,
                "An account with this email already exists.");
        }

        // Public registration always creates a Customer account.
        var user = new User
        {
            Id = Guid.NewGuid(),
            FullName = request.FullName.Trim(),
            Email = email,
            Role = UserRole.Customer,
            Location = string.IsNullOrWhiteSpace(request.Location) ? null : request.Location.Trim(),
            CreatedUtc = DateTime.UtcNow
        };

        user.PasswordHash = _passwordHasher.HashPassword(user, request.Password);

        await _userRepository.AddAsync(user);

        return GenerateToken(user);
    }

    public async Task<AuthResponseDto> LoginAsync(LoginRequestDto request)
    {
        var user = await _userRepository.GetByEmailAsync(request.Email);

        if (user is null)
        {
            throw new AppException(
                StatusCodes.Status401Unauthorized,
                ErrorCodes.InvalidCredentials,
                "Invalid email or password.");
        }

        var result = _passwordHasher.VerifyHashedPassword(
            user,
            user.PasswordHash,
            request.Password);

        if (result == PasswordVerificationResult.Failed)
        {
            throw new AppException(
                StatusCodes.Status401Unauthorized,
                ErrorCodes.InvalidCredentials,
                "Invalid email or password.");
        }

        return GenerateToken(user);
    }

    private AuthResponseDto GenerateToken(User user)
    {
        var jwtSettings = _configuration.GetSection("Jwt");
        var key = jwtSettings["Key"]
            ?? throw new InvalidOperationException("JWT key is missing.");

        var expiresMinutes = double.TryParse(jwtSettings["ExpiresInMinutes"], out var parsed)
            ? parsed
            : 60;
        var expiresUtc = DateTime.UtcNow.AddMinutes(expiresMinutes);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.FullName),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Role, user.Role.ToString())
        };

        var securityKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key));
        var credentials = new SigningCredentials(securityKey, SecurityAlgorithms.HmacSha256);

        var token = new JwtSecurityToken(
            jwtSettings["Issuer"],
            jwtSettings["Audience"],
            claims,
            expires: expiresUtc,
            signingCredentials: credentials);

        return new AuthResponseDto
        {
            UserId = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            Role = user.Role,
            Location = user.Location,
            Token = new JwtSecurityTokenHandler().WriteToken(token),
            ExpiresUtc = expiresUtc
        };
    }
}
