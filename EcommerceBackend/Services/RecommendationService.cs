using EcommerceBackend.Data;
using EcommerceBackend.DTOs;
using EcommerceBackend.Interfaces;
using Microsoft.EntityFrameworkCore;
using System.Net.Http.Json;

namespace EcommerceBackend.Services
{
    public class RecommendationService : IRecommendationService
    {
        private readonly HttpClient _httpClient;
        private readonly AppDbContext _context;

        public RecommendationService(
            HttpClient httpClient,
            AppDbContext context)
        {
            _httpClient = httpClient;
            _context = context;
        }

        public async Task<IEnumerable<RecommendationDto>> GetRecommendationsAsync(
            string customerId)
        {
            // 1. Get recommendations from Python ALS API
            var url = $"http://127.0.0.1:8000/recommendations/{Uri.EscapeDataString(customerId)}?limit=10";

            var response = await _httpClient.GetFromJsonAsync<PythonRecommendationResponse>(url);

            if (response?.Recommendations == null ||
                response.Recommendations.Count == 0)
            {
                return new List<RecommendationDto>();
            }

            // 2. Get recommended product IDs
            var productIds = response.Recommendations
                .Select(r => r.ProductId)
                .ToList();

            // 3. Get product details from MySQL
            var products = await _context.Products
                .Where(p => productIds.Contains(p.ProductId))
                .OrderBy(p => p.Id)
                .ToListAsync();

            var productLookup = products
                .GroupBy(p => p.ProductId)
                .ToDictionary(g => g.Key, g => g.First());

            // 4. Build final recommendations in ALS order
            var result = new List<RecommendationDto>();

            foreach (var recommendation in response.Recommendations)
            {
                if (!productLookup.TryGetValue(
                    recommendation.ProductId, out var product))
                {
                    continue;
                }

                result.Add(new RecommendationDto
                {
                    ProductId = product.ProductId,
                    Category = product.Category,
                    Subcategory = product.Subcategory,
                    Brand = product.Brand,
                    Price = product.Price,
                    FinalPrice = product.Price,
                    Rating = 0
                });
            }

            return result;
        }

        private class PythonRecommendationResponse
        {
            public string CustomerId { get; set; } = string.Empty;
            public List<PythonRecommendationItem> Recommendations { get; set; } = new();
        }

        private class PythonRecommendationItem
        {
            public string ProductId { get; set; } = string.Empty;
            public double Score { get; set; }
        }
    }
}