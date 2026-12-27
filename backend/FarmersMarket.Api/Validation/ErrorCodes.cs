namespace FarmersMarket.Api.Validation;

public static class ErrorCodes
{
    public const string ValidationFailed = "VALIDATION_FAILED";
    public const string InvalidCredentials = "INVALID_CREDENTIALS";
    public const string DuplicateAccount = "DUPLICATE_ACCOUNT";
    public const string ProductNotFound = "PRODUCT_NOT_FOUND";
    public const string InsufficientStock = "INSUFFICIENT_STOCK";
    public const string OrderNotFound = "ORDER_NOT_FOUND";
    public const string ForbiddenResource = "FORBIDDEN_RESOURCE";
    public const string InvalidOrderTransition = "INVALID_ORDER_TRANSITION";
    public const string RateLimited = "RATE_LIMITED";
    public const string ServerError = "INTERNAL_ERROR";
}
