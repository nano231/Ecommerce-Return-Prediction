namespace EcommerceBackend.Models
{
    public class Product
    {
        public long Id { get; set; }

        public string ProductId { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public string Subcategory { get; set; } = string.Empty;

        public string Brand { get; set; } = string.Empty;

        public decimal Price { get; set; }
    }
}