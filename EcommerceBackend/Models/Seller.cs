namespace EcommerceBackend.Models
{
    public class Seller
    {
        public long Id { get; set; }

        public string SellerId { get; set; } = string.Empty;

        public decimal SellerRating { get; set; }
    }
}