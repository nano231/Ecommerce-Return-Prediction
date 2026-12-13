using EcommerceBackend.DTOs;

namespace EcommerceBackend.Interfaces
{
    public interface ICustomerService
    {
        Task<IEnumerable<CustomerProductDto>> GetCustomerProductsAsync(
            string customerId);
    }
}