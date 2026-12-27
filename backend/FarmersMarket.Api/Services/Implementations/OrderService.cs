using FarmersMarket.Api.Data;
using FarmersMarket.Api.DTOs.Common;
using FarmersMarket.Api.DTOs.OrderDTOs;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using FarmersMarket.Api.Services.Interfaces;
using FarmersMarket.Api.Validation;

namespace FarmersMarket.Api.Services.Implementations;

public class OrderService : IOrderService
{
    private const string DefaultPaymentNote = "Arranged outside the app on pickup.";

    private readonly AppDbContext _db;
    private readonly IOrderRepository _orderRepository;
    private readonly IProductRepository _productRepository;
    private readonly IUserRepository _userRepository;

    public OrderService(
        AppDbContext db,
        IOrderRepository orderRepository,
        IProductRepository productRepository,
        IUserRepository userRepository)
    {
        _db = db;
        _orderRepository = orderRepository;
        _productRepository = productRepository;
        _userRepository = userRepository;
    }

    public async Task<OrderResponseDto> CreateOrderAsync(
        Guid customerId,
        CreateOrderRequestDto request)
    {
        if (request.Items is null || request.Items.Count == 0)
        {
            throw new AppException(
                StatusCodes.Status400BadRequest,
                ErrorCodes.ValidationFailed,
                "An order must contain at least one item.");
        }

        foreach (var item in request.Items)
        {
            if (!item.ProductId.HasValue || item.ProductId.Value == Guid.Empty || item.Quantity <= 0)
            {
                throw new AppException(
                    StatusCodes.Status400BadRequest,
                    ErrorCodes.ValidationFailed,
                    "Each order item needs a valid product ID and a quantity greater than zero.");
            }
        }

        // Merge duplicate lines and sort by ProductId to avoid lock-order deadlocks.
        var requestedItems = request.Items
            .GroupBy(i => i.ProductId!.Value)
            .Select(g => new { ProductId = g.Key, Quantity = g.Sum(i => i.Quantity) })
            .OrderBy(i => i.ProductId)
            .ToList();

        var now = DateTime.UtcNow;
        var orderId = Guid.NewGuid();

        await using var transaction = await _db.Database.BeginTransactionAsync();

        var products = await _productRepository.GetByIdsAsync(requestedItems.Select(i => i.ProductId));
        var productMap = products.ToDictionary(p => p.Id);

        Guid? farmerId = null;
        decimal totalAmount = 0m;
        var orderItems = new List<OrderItem>();

        foreach (var req in requestedItems)
        {
            if (!productMap.TryGetValue(req.ProductId, out var product) || !product.IsActive)
            {
                throw new AppException(
                    StatusCodes.Status404NotFound,
                    ErrorCodes.ProductNotFound,
                    "One or more products are unavailable.");
            }

            if (farmerId.HasValue && farmerId.Value != product.FarmerId)
            {
                throw new AppException(
                    StatusCodes.Status400BadRequest,
                    ErrorCodes.ValidationFailed,
                    "All items in an order must belong to the same farmer.");
            }

            farmerId = product.FarmerId;

            var reserved = await _productRepository.TryDecrementStockAsync(req.ProductId, req.Quantity, now);
            if (!reserved)
            {
                throw new AppException(
                    StatusCodes.Status409Conflict,
                    ErrorCodes.InsufficientStock,
                    $"Not enough stock available for {product.Name}.");
            }

            var lineTotal = product.PriceEtb * req.Quantity;
            totalAmount += lineTotal;

            orderItems.Add(new OrderItem
            {
                Id = Guid.NewGuid(),
                OrderId = orderId,
                ProductId = product.Id,
                ProductNameSnapshot = product.Name,
                Unit = product.Unit,
                UnitPriceEtb = product.PriceEtb,
                Quantity = req.Quantity,
                LineTotalEtb = lineTotal
            });
        }

        var order = new Order
        {
            Id = orderId,
            CustomerId = customerId,
            FarmerId = farmerId!.Value,
            Status = OrderStatus.Pending,
            TotalAmountEtb = totalAmount,
            CreatedUtc = now,
            UpdatedUtc = now
        };

        await _orderRepository.AddAsync(order, orderItems);
        await transaction.CommitAsync();

        var users = await _userRepository.GetByIdsAsync([order.CustomerId, order.FarmerId]);
        return MapToResponse(order, orderItems, users);
    }

    public async Task<PageResponseDto<OrderResponseDto>> GetCustomerOrdersAsync(
        Guid customerId,
        OrderQueryDto query)
    {
        var (page, pageSize) = QueryHelper.NormalizePaging(query.Page, query.PageSize);
        var (orders, totalCount) = await _orderRepository.QueryAsync(query, customerId, null);
        var dtos = await MapListAsync(orders);

        return PageResponseDto<OrderResponseDto>.Create(dtos, page, pageSize, totalCount);
    }

    public async Task<PageResponseDto<OrderResponseDto>> GetFarmerOrdersAsync(
        Guid farmerId,
        OrderQueryDto query)
    {
        var (page, pageSize) = QueryHelper.NormalizePaging(query.Page, query.PageSize);
        var (orders, totalCount) = await _orderRepository.QueryAsync(query, null, farmerId);
        var dtos = await MapListAsync(orders);

        return PageResponseDto<OrderResponseDto>.Create(dtos, page, pageSize, totalCount);
    }

    public async Task<OrderResponseDto> GetOrderByIdAsync(
        Guid requestingUserId,
        bool isAdmin,
        Guid orderId)
    {
        var order = await _orderRepository.GetByIdAsync(orderId)
            ?? throw new AppException(
                StatusCodes.Status404NotFound,
                ErrorCodes.OrderNotFound,
                "Order not found.");

        if (!isAdmin && order.CustomerId != requestingUserId && order.FarmerId != requestingUserId)
        {
            throw new AppException(
                StatusCodes.Status403Forbidden,
                ErrorCodes.ForbiddenResource,
                "You do not have permission to view this order.");
        }

        var items = await _orderRepository.GetItemsByOrderIdAsync(order.Id);
        var users = await _userRepository.GetByIdsAsync([order.CustomerId, order.FarmerId]);

        return MapToResponse(order, items, users);
    }

    public async Task<OrderResponseDto> ConfirmOrderAsync(Guid farmerId, Guid orderId)
    {
        return await TransitionFarmerOrderAsync(
            farmerId,
            orderId,
            OrderStatus.Pending,
            OrderStatus.Confirmed,
            "Only pending orders can be confirmed.");
    }

    public async Task<OrderResponseDto> CompleteOrderAsync(Guid farmerId, Guid orderId)
    {
        return await TransitionFarmerOrderAsync(
            farmerId,
            orderId,
            OrderStatus.Confirmed,
            OrderStatus.Completed,
            "Only confirmed orders can be completed.");
    }

    public async Task<OrderResponseDto> CancelOrderAsync(Guid requestingUserId, Guid orderId)
    {
        var order = await _orderRepository.GetByIdAsync(orderId)
            ?? throw new AppException(
                StatusCodes.Status404NotFound,
                ErrorCodes.OrderNotFound,
                "Order not found.");

        var isCustomer = order.CustomerId == requestingUserId;
        var isFarmer = order.FarmerId == requestingUserId;

        if (!isCustomer && !isFarmer)
        {
            throw new AppException(
                StatusCodes.Status403Forbidden,
                ErrorCodes.ForbiddenResource,
                "You are not authorized to cancel this order.");
        }

        var canCancel = isCustomer
            ? order.Status == OrderStatus.Pending
            : order.Status is OrderStatus.Pending or OrderStatus.Confirmed;

        if (!canCancel)
        {
            throw new AppException(
                StatusCodes.Status409Conflict,
                ErrorCodes.InvalidOrderTransition,
                "This order can no longer be cancelled.");
        }

        var now = DateTime.UtcNow;

        await using var transaction = await _db.Database.BeginTransactionAsync();

        // Transition status conditionally so concurrent cancel requests only restore stock once.
        var changed = await _orderRepository.TryTransitionStatusAsync(
            order.Id,
            order.Status,
            OrderStatus.Cancelled,
            now);

        if (!changed)
        {
            throw new AppException(
                StatusCodes.Status409Conflict,
                ErrorCodes.InvalidOrderTransition,
                "Order status changed. Please refresh and try again.");
        }

        var items = await _orderRepository.GetItemsByOrderIdAsync(order.Id);

        foreach (var item in items.OrderBy(i => i.ProductId))
        {
            await _productRepository.IncrementStockAsync(item.ProductId, item.Quantity, now);
        }

        await transaction.CommitAsync();

        order.Status = OrderStatus.Cancelled;
        order.UpdatedUtc = now;

        var users = await _userRepository.GetByIdsAsync([order.CustomerId, order.FarmerId]);
        return MapToResponse(order, items, users);
    }

    private async Task<OrderResponseDto> TransitionFarmerOrderAsync(
        Guid farmerId,
        Guid orderId,
        OrderStatus expectedStatus,
        OrderStatus targetStatus,
        string invalidMessage)
    {
        var order = await _orderRepository.GetByIdAsync(orderId)
            ?? throw new AppException(
                StatusCodes.Status404NotFound,
                ErrorCodes.OrderNotFound,
                "Order not found.");

        if (order.FarmerId != farmerId)
        {
            throw new AppException(
                StatusCodes.Status403Forbidden,
                ErrorCodes.ForbiddenResource,
                "You are not authorized to update this order.");
        }

        if (order.Status != expectedStatus)
        {
            throw new AppException(
                StatusCodes.Status409Conflict,
                ErrorCodes.InvalidOrderTransition,
                invalidMessage);
        }

        var now = DateTime.UtcNow;
        var changed = await _orderRepository.TryTransitionStatusAsync(
            order.Id,
            expectedStatus,
            targetStatus,
            now);

        if (!changed)
        {
            throw new AppException(
                StatusCodes.Status409Conflict,
                ErrorCodes.InvalidOrderTransition,
                "Order status changed. Please refresh and try again.");
        }

        order.Status = targetStatus;
        order.UpdatedUtc = now;

        var items = await _orderRepository.GetItemsByOrderIdAsync(order.Id);
        var users = await _userRepository.GetByIdsAsync([order.CustomerId, order.FarmerId]);

        return MapToResponse(order, items, users);
    }

    private async Task<List<OrderResponseDto>> MapListAsync(List<Order> orders)
    {
        if (orders.Count == 0)
        {
            return [];
        }

        var itemsByOrder = await _orderRepository.GetItemsByOrderIdsAsync(orders.Select(o => o.Id));
        var userIds = orders.SelectMany(o => new[] { o.CustomerId, o.FarmerId });
        var users = await _userRepository.GetByIdsAsync(userIds);

        return orders
            .Select(o => MapToResponse(
                o,
                itemsByOrder.TryGetValue(o.Id, out var items) ? items : [],
                users))
            .ToList();
    }

    private static OrderResponseDto MapToResponse(
        Order order,
        List<OrderItem> items,
        Dictionary<Guid, User> users)
    {
        users.TryGetValue(order.CustomerId, out var customer);
        users.TryGetValue(order.FarmerId, out var farmer);

        return new OrderResponseDto
        {
            Id = order.Id,
            Reference = $"FM-{order.Id.ToString("N")[..8].ToUpperInvariant()}",
            CustomerId = order.CustomerId,
            CustomerName = customer?.FullName ?? "Customer",
            CustomerContact = customer?.Email,
            FarmerId = order.FarmerId,
            FarmName = farmer?.FullName,
            PickupArea = farmer?.Location,
            PaymentNote = DefaultPaymentNote,
            Status = order.Status,
            TotalAmountEtb = order.TotalAmountEtb,
            CreatedUtc = order.CreatedUtc,
            UpdatedUtc = order.UpdatedUtc,
            Items = items.Select(item => new OrderItemResponseDto
            {
                Id = item.Id,
                ProductId = item.ProductId,
                ProductNameSnapshot = item.ProductNameSnapshot,
                Unit = item.Unit,
                UnitPriceEtb = item.UnitPriceEtb,
                Quantity = item.Quantity,
                LineTotalEtb = item.LineTotalEtb
            }).ToList()
        };
    }
}
