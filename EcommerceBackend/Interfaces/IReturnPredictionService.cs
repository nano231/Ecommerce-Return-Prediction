using EcommerceBackend.DTOs;

namespace EcommerceBackend.Interfaces
{
    public interface IReturnPredictionService
    {
        Task<ReturnPredictionResponseDto> PredictReturnAsync(
            ReturnPredictionRequestDto request);
    }
}