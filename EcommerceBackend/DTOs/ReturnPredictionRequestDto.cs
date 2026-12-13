namespace EcommerceBackend.DTOs
{
    public class ReturnPredictionRequestDto
    {
        // Categorical Features
        public string Category { get; set; } = string.Empty;
        public string Subcategory { get; set; } = string.Empty;
        public string Brand { get; set; } = string.Empty;
        public string Location { get; set; } = string.Empty;
        public string Device { get; set; } = string.Empty;
        public string PaymentMethod { get; set; } = string.Empty;

        // Numerical Features
        public decimal Price { get; set; }
        public decimal Discount { get; set; }
        public decimal FinalPrice { get; set; }
        public decimal Rating { get; set; }
        public int ReviewCount { get; set; }
        public int Stock { get; set; }
        public decimal SellerRating { get; set; }
        public int ShippingTimeDays { get; set; }
    }
}