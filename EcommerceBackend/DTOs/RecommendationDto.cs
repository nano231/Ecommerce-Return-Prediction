namespace EcommerceBackend.DTOs
{
    public class RecommendationDto
    {
        public string ProductId { get; set; } = string.Empty;

        public string Category { get; set; } = string.Empty;

        public string Subcategory { get; set; } = string.Empty;

        public string Brand { get; set; } = string.Empty;

        public decimal Price { get; set; }

        public decimal FinalPrice { get; set; }

        public decimal Rating { get; set; }
    }
}
