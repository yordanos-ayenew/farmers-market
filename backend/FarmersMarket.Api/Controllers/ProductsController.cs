using System.Security.Claims;
using FarmersMarket.Api.DTOs.Common;
using FarmersMarket.Api.DTOs.ProductDTOs;
using FarmersMarket.Api.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace FarmersMarket.Api.Controllers;

[ApiController]
[Route("api/v1/products")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;

    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }

    [HttpGet]
    public async Task<ActionResult<PageResponseDto<ProductResponseDto>>> GetAll(
        [FromQuery] ProductQueryDto query)
    {
        var result = await _productService.GetProductsAsync(query, null, activeOnly: true);
        return Ok(result);
    }

    [HttpGet("{id:guid}")]
    public async Task<ActionResult<ProductResponseDto>> GetById(Guid id)
    {
        var userId = TryGetCurrentUserId();
        var isAdmin = User.IsInRole("Admin");

        var product = await _productService.GetByIdAsync(id, userId, isAdmin);
        return Ok(product);
    }

    [Authorize(Roles = "Farmer")]
    [HttpGet("/api/v1/me/products")]
    public async Task<ActionResult<PageResponseDto<ProductResponseDto>>> GetMyProducts(
        [FromQuery] ProductQueryDto query)
    {
        var farmerId = GetCurrentUserId();
        var result = await _productService.GetProductsAsync(query, farmerId, activeOnly: false);
        return Ok(result);
    }

    [Authorize(Roles = "Farmer")]
    [HttpPost]
    public async Task<ActionResult<ProductResponseDto>> Create(
        [FromBody] CreateProductRequestDto request)
    {
        var farmerId = GetCurrentUserId();
        var product = await _productService.CreateAsync(farmerId, request);

        return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
    }

    [Authorize(Roles = "Farmer,Admin")]
    [HttpPut("{id:guid}")]
    public async Task<ActionResult<ProductResponseDto>> Update(
        Guid id,
        [FromBody] UpdateProductRequestDto request)
    {
        var userId = GetCurrentUserId();
        var isAdmin = User.IsInRole("Admin");

        var product = await _productService.UpdateAsync(id, userId, isAdmin, request);
        return Ok(product);
    }

    [Authorize(Roles = "Farmer,Admin")]
    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Deactivate(Guid id)
    {
        var userId = GetCurrentUserId();
        var isAdmin = User.IsInRole("Admin");

        await _productService.DeactivateAsync(id, userId, isAdmin);
        return NoContent();
    }

    private Guid GetCurrentUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.Parse(userId!);
    }

    private Guid? TryGetCurrentUserId()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.TryParse(userId, out var id) ? id : null;
    }
}
