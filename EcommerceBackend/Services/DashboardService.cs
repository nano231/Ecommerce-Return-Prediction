using EcommerceBackend.Data;
using EcommerceBackend.DTOs;
using EcommerceBackend.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace EcommerceBackend.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardSummaryDto> GetSummaryAsync()
        {
            var customers = await _context.Purchases
                .Select(p => p.UserId)
                .Distinct()
                .CountAsync();

            var products = await _context.Purchases
                .Select(p => p.ProductId)
                .Distinct()
                .CountAsync();

            var records = await _context.Purchases.CountAsync();

            var rating = await _context.Purchases
                .Select(p => (double?)p.Rating)
                .AverageAsync() ?? 0;

            return new DashboardSummaryDto
            {
                Customers = customers,
                Products = products,
                Records = records,
                Rating = rating.ToString("F2")
            };
        }
    }
}