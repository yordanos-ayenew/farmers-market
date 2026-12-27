namespace FarmersMarket.Api.DTOs.Common;

public class ApiErrorDetail
{
    public string? Field { get; set; }

    public string? Code { get; set; }

    public string Message { get; set; } = string.Empty;
}

public class ApiErrorResponse
{
    public string Code { get; set; } = string.Empty;

    public string Message { get; set; } = string.Empty;

    public List<ApiErrorDetail> Details { get; set; } = [];
}
