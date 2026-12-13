using EcommerceBackend.DTOs;
using EcommerceBackend.Interfaces;
using System.Net.Http.Json;

namespace EcommerceBackend.Services
{
    public class ReturnPredictionService : IReturnPredictionService
    {
        private readonly HttpClient _httpClient;
        private readonly IConfiguration _configuration;

        public ReturnPredictionService(
            HttpClient httpClient,
            IConfiguration configuration)
        {
            _httpClient = httpClient;
            _configuration = configuration;
        }

        public async Task<ReturnPredictionResponseDto> PredictReturnAsync(
            ReturnPredictionRequestDto request)
        {
            var baseUrl = _configuration["MLService:BaseUrl"];

            if (string.IsNullOrWhiteSpace(baseUrl))
            {
                throw new InvalidOperationException(
                    "MLService BaseUrl is not configured.");
            }

            var url = $"{baseUrl.TrimEnd('/')}/predict/return";

            var response = await _httpClient.PostAsJsonAsync(url, request);

            response.EnsureSuccessStatusCode();

            var result = await response.Content
                .ReadFromJsonAsync<ReturnPredictionResponseDto>();

            if (result == null)
            {
                throw new InvalidOperationException(
                    "MLService returned an empty response.");
            }

            return result;
        }
    }
}