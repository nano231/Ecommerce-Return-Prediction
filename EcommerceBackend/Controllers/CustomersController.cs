using EcommerceBackend.DTOs;
using EcommerceBackend.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EcommerceBackend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomersController : ControllerBase
    {
        private readonly ICustomerService _customerService;

        public CustomersController(ICustomerService customerService)
        {
            _customerService = customerService;
        }

        [HttpGet("{customerId}/products")]
        public async Task<ActionResult<IEnumerable<CustomerProductDto>>> GetCustomerProducts(
            string customerId)
        {
            var result = await _customerService.GetCustomerProductsAsync(customerId);

            return Ok(result);
        }
    }
}