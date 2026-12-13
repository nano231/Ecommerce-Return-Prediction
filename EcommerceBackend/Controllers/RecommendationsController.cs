using EcommerceBackend.DTOs;
using EcommerceBackend.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EcommerceBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RecommendationsController : ControllerBase
    {
        private readonly IRecommendationService _recommendationService;

        public RecommendationsController(
            IRecommendationService recommendationService)
        {
            _recommendationService = recommendationService;
        }

        [HttpGet("{customerId}")]
        public async Task<ActionResult<IEnumerable<RecommendationDto>>> GetRecommendations(
            string customerId)
        {
            var result = await _recommendationService.GetRecommendationsAsync(customerId);

            return Ok(result);
        }
    }
}