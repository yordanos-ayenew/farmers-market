using FarmersMarket.Api.Data;
using FarmersMarket.Api.DTOs.OrderDTOs;
using FarmersMarket.Api.Models;
using FarmersMarket.Api.Repositories.Interfaces;
using FarmersMarket.Api.Services.Interfaces;

namespace FarmersMarket.Api.Services.Implementations;

public class OrderService : IOrderService
{
    // Gives the service access to our temporary in-memory order data.
    private readonly IOrderRepository _orderRepository;
    private readonly IProductRepository _productRepository;

    // Constructor injection
    public OrderService(IOrderRepository orderRepository,
        IProductRepository productRepository)
    {
        _orderRepository = orderRepository;
        _productRepository = productRepository;
    }

    public async Task<OrderResponseDto> CreateOrderAsync(
    Guid customerId,
    CreateOrderRequestDto request)
    {
        if (customerId == Guid.Empty)
        {
            throw new ArgumentException("Customer ID is required.");
        }

        if (request.Items is null || request.Items.Count == 0)
        {
            throw new ArgumentException(
                "An order must contain at least one item.");
        }

        foreach (var item in request.Items)
        {
            if (!item.ProductId.HasValue ||
                item.ProductId.Value == Guid.Empty)
            {
                throw new ArgumentException("Invalid product ID.");
            }

            if (item.Quantity <= 0)
            {
                throw new ArgumentException(
                    "Quantity must be greater than zero.");
            }
        }

        // Combine duplicate product IDs and calculate total quantities.
        var groupedItems = request.Items
            .GroupBy(item => item.ProductId!.Value)
            .Select(group => new
            {
                ProductId = group.Key,
                Quantity = group.Sum(item => item.Quantity)
            })
            .ToList();

        var orderItems = new List<OrderItem>();
        Guid? farmerId = null;
        decimal totalAmount = 0;

        foreach (var requestedItem in groupedItems)
        {

            var product = await _productRepository.GetByIdAsync(
                requestedItem.ProductId);

            if (product is null || !product.IsActive)
            {
                throw new KeyNotFoundException(
                    "Product not found or unavailable.");
            }

            if (product.StockQuantity < requestedItem.Quantity)
            {
                throw new InvalidOperationException(
                    $"Insufficient stock for {product.Name}.");
            }

            if (farmerId.HasValue && farmerId.Value != product.FarmerId)
            {
                throw new InvalidOperationException(
                    "All products in an order must belong to the same farmer.");
            }

            farmerId = product.FarmerId;

            decimal lineTotal =
                product.PriceEtb * requestedItem.Quantity;

            totalAmount += lineTotal;

            orderItems.Add(new OrderItem
            {
                Id = Guid.NewGuid(),
                ProductId = product.Id,
                ProductNameSnapshot = product.Name,
                UnitPriceEtb = product.PriceEtb,
                Quantity = requestedItem.Quantity,
                LineTotalEtb = lineTotal
            });
        }

        // Deduct inventory after all products have passed validation.
        foreach (var item in orderItems)
        {
            var product = await _productRepository.GetByIdAsync(
                item.ProductId);

            if (product is null ||
                !product.IsActive ||
                product.StockQuantity < item.Quantity)
            {
                throw new InvalidOperationException(
                    "Product availability changed. Please try again.");
            }

            product.StockQuantity -= item.Quantity;

            await _productRepository.UpdateAsync(product);
        }

        var order = new Order
        {
            Id = Guid.NewGuid(),
            CustomerId = customerId,
            FarmerId = farmerId!.Value,
            Status = OrderStatus.Pending,
            TotalAmountEtb = totalAmount,
            CreatedUtc = DateTime.UtcNow,
            UpdatedUtc = DateTime.UtcNow,
            Items = orderItems
        };

        foreach (var item in order.Items)
        {
            item.OrderId = order.Id;
        }
        
       await _orderRepository.AddAsync(order);

        return MapToOrderResponseDto(order);
    }

    // Retrieves all orders belonging to a specific customer.
   public async Task<List<OrderResponseDto>> GetCustomerOrdersAsync(
    Guid customerId)
    {
        var orders = await _orderRepository.GetByCustomerIdAsync(customerId);

        return orders
            .Select(MapToOrderResponseDto)
            .ToList();
    }

    // Retrieves one order, but only if it belongs to the specified customer.
    public async Task<OrderResponseDto?> GetOrderByIdAsync(
        Guid requestingUserId,
        Guid orderId)
    {
        var order = await _orderRepository.GetByIdAsync(orderId);

        if (order is null ||
            (order.CustomerId != requestingUserId &&
            order.FarmerId != requestingUserId))
        {
            return null;
        }

        return MapToOrderResponseDto(order);
    }

    // Retrieves all orders assigned to a specific farmer.
    public async Task<List<OrderResponseDto>> GetFarmerOrdersAsync(
        Guid farmerId)
    {
        var orders = await _orderRepository.GetByFarmerIdAsync(farmerId);

        return orders
            .Select(MapToOrderResponseDto)
            .ToList();
    }
    // Allows the assigned farmer to confirm a pending order.
    public async Task<OrderResponseDto> ConfirmOrderAsync(
        Guid farmerId,
        Guid orderId
    )
    {
        // Find the order using its ID.
        var order = await _orderRepository.GetByIdAsync(orderId);

        // Check whether the order exists.
        if (order is null)
        {
            throw new KeyNotFoundException("Order not found.");
        }

        // Verify that this farmer owns the order.
        if (order.FarmerId != farmerId)
        {
            throw new UnauthorizedAccessException(
                "You are not authorized to confirm this order."
            );
        }

        // Only Pending orders can be confirmed.
        if (order.Status != OrderStatus.Pending)
        {
            throw new InvalidOperationException(
                "Only pending orders can be confirmed."
            );
        }

        // Update the order status.
        order.Status = OrderStatus.Confirmed;
        order.UpdatedUtc = DateTime.UtcNow;

        // Persist the updated order through the repository.
        await _orderRepository.UpdateAsync(order);

        // Return the updated order as a response DTO.
        return MapToOrderResponseDto(order);
    }

    // Allows the assigned farmer to complete a confirmed order.
    public async Task<OrderResponseDto> CompleteOrderAsync(
        Guid farmerId,
        Guid orderId
    )
    {
        // Find the order using its ID.
        var order = await _orderRepository.GetByIdAsync(orderId);

        // Check whether the order exists.
        if (order is null)
        {
            throw new KeyNotFoundException("Order not found.");
        }

        // Verify that this farmer owns the order.
        if (order.FarmerId != farmerId)
        {
            throw new UnauthorizedAccessException(
                "You are not authorized to complete this order."
            );
        }

        // Only Confirmed orders can be completed.
        if (order.Status != OrderStatus.Confirmed)
        {
            throw new InvalidOperationException(
                "Only confirmed orders can be completed."
            );
        }

        // Update the order status.
        order.Status = OrderStatus.Completed;
        order.UpdatedUtc = DateTime.UtcNow;

        await _orderRepository.UpdateAsync(order);

        // Return the updated order as a response DTO.
       return MapToOrderResponseDto(order);
    }

    // Allows the customer or assigned farmer to cancel an eligible order.
    public async Task<OrderResponseDto> CancelOrderAsync(
    Guid requestingUserId,
    Guid orderId)
    {
        var order = await _orderRepository.GetByIdAsync(orderId);

        if (order is null)
        {
            throw new KeyNotFoundException("Order not found.");
        }

        bool isCustomer = order.CustomerId == requestingUserId;
        bool isFarmer = order.FarmerId == requestingUserId;

        if (!isCustomer && !isFarmer)
        {
            throw new UnauthorizedAccessException(
                "You are not authorized to cancel this order."
            );
        }

        if (isCustomer && order.Status != OrderStatus.Pending)
        {
            throw new InvalidOperationException(
                "Customers can only cancel pending orders."
            );
        }

        if (isFarmer &&
            order.Status != OrderStatus.Pending &&
            order.Status != OrderStatus.Confirmed)
        {
            throw new InvalidOperationException(
                "Farmers can only cancel pending or confirmed orders."
            );
        }

       // Retrieve all products before changing stock.
        var productsToRestore = new List<(Product Product, int Quantity)>();

        foreach (var item in order.Items)
        {
            var product = await _productRepository.GetByIdAsync(item.ProductId);

            if (product is null)
            {
                throw new InvalidOperationException(
                    $"Product {item.ProductId} could not be found. Cancellation cannot proceed.");
            }

            productsToRestore.Add((product, item.Quantity));
        }

        // Restore the stock for every product.
        foreach (var entry in productsToRestore)
        {
            entry.Product.StockQuantity += entry.Quantity;

            await _productRepository.UpdateAsync(entry.Product);
        }

        // Update the order status.
        order.Status = OrderStatus.Cancelled;
        order.UpdatedUtc = DateTime.UtcNow;

        await _orderRepository.UpdateAsync(order);

        return MapToOrderResponseDto(order);
    }

    // Converts our internal Order model into the DTO returned by the API.
    private static OrderResponseDto MapToOrderResponseDto(Order order)
    {
        return new OrderResponseDto
        {
            Id = order.Id,
            CustomerId = order.CustomerId,
            FarmerId = order.FarmerId,
            Status = order.Status,
            TotalAmountEtb = order.TotalAmountEtb,
            CreatedUtc = order.CreatedUtc,
            UpdatedUtc = order.UpdatedUtc,

            // Convert every OrderItem model into an OrderItemResponseDto.
            Items = order.Items.Select(item => new OrderItemResponseDto
            {
                Id = item.Id,
                ProductId = item.ProductId,
                ProductName = item.ProductNameSnapshot,
                UnitPriceEtb = item.UnitPriceEtb,
                Quantity = item.Quantity,
                LineTotalEtb = item.LineTotalEtb
            }).ToList()
        };
    }

}
