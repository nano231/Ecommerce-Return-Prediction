using EcommerceBackend.DTOs;
using EcommerceBackend.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EcommerceBackend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReturnPredictionController : ControllerBase
    {
        private readonly IReturnPredictionService _predictionService;

        public ReturnPredictionController(
            IReturnPredictionService predictionService)
        {
            _predictionService = predictionService;
        }

        [HttpPost]
        public async Task<ActionResult<ReturnPredictionResponseDto>> Predict(
            [FromBody] ReturnPredictionRequestDto request)
        {
            var result = await _predictionService.PredictReturnAsync(request);

            return Ok(result);
        }
    }
}