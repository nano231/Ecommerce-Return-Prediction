using EcommerceBackend.DTOs;

namespace EcommerceBackend.Interfaces
{
    public interface IRecommendationService
    {
        Task<IEnumerable<RecommendationDto>> GetRecommendationsAsync(
            string customerId);
    }
}