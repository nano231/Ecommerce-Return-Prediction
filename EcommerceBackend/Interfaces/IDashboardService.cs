using EcommerceBackend.DTOs;

namespace EcommerceBackend.Interfaces
{
    public interface IDashboardService
    {
        Task<DashboardSummaryDto> GetSummaryAsync();
    }
}
