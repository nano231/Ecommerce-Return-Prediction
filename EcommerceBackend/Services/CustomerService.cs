using EcommerceBackend.Data;
using EcommerceBackend.DTOs;
using EcommerceBackend.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EcommerceBackend.Services
{
    public class CustomerService : ICustomerService
    {
        private readonly AppDbContext _context;

        public CustomerService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<CustomerProductDto>> GetCustomerProductsAsync(
            string customerId)
        {
            // Get all purchases for this customer
            var purchases = await _context.Purchases
                .Where(p => p.UserId == customerId)
                .Select(p => new
                {
                    p.ProductId,
                    p.FinalPrice,
                    p.Rating,
                    p.ReviewCount,
                    p.PurchaseDate
                })
                .ToListAsync();

            // Group purchases by ProductId
            var purchaseGroups = purchases
                .GroupBy(p => p.ProductId)
                .ToList();

            var productIds = purchaseGroups
                .Select(g => g.Key)
                .ToList();

            // Get product information
            var products = await _context.Products
                .Where(p => productIds.Contains(p.ProductId))
                .OrderBy(p => p.Id)
                .ToListAsync();

            // Keep one product record per ProductId
            var productLookup = products
                .GroupBy(p => p.ProductId)
                .ToDictionary(g => g.Key, g => g.First());

            var result = new List<CustomerProductDto>();

            foreach (var group in purchaseGroups)
            {
                if (!productLookup.TryGetValue(group.Key, out var product))
                    continue;

                var latestPurchase = group
                    .OrderByDescending(p => p.PurchaseDate)
                    .First();

                result.Add(new CustomerProductDto
                {
                    ProductId = product.ProductId,
                    Category = product.Category,
                    Subcategory = product.Subcategory,
                    Brand = product.Brand,
                    Price = product.Price,
                    FinalPrice = latestPurchase.FinalPrice,
                    Rating = latestPurchase.Rating,
                    ReviewCount = latestPurchase.ReviewCount,
                    PurchaseCount = group.Count()
                });
            }

            return result;
        }
    }
}