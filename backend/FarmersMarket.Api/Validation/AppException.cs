using FarmersMarket.Api.DTOs.Common;

namespace FarmersMarket.Api.Validation;

public class AppException : Exception
{
    public int StatusCode { get; }

    public string Code { get; }

    public List<ApiErrorDetail> Details { get; }

    public AppException(
        int statusCode,
        string code,
        string message,
        List<ApiErrorDetail>? details = null) : base(message)
    {
        StatusCode = statusCode;
        Code = code;
        Details = details ?? [];
    }
}
