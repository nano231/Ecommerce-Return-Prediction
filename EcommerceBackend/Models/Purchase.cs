namespace EcommerceBackend.Models
{
    public class Purchase
    {
        public long PurchaseId { get; set; }

        public string UserId { get; set; } = string.Empty;

        public string ProductId { get; set; } = string.Empty;

        public string SellerId { get; set; } = string.Empty;

        public decimal Discount { get; set; }

        public decimal FinalPrice { get; set; }

        public decimal Rating { get; set; }

        public int ReviewCount { get; set; }

        public int Stock { get; set; }

        public DateTime PurchaseDate { get; set; }

        public int ShippingTimeDays { get; set; }

        public string Location { get; set; } = string.Empty;

        public string Device { get; set; } = string.Empty;

        public string PaymentMethod { get; set; } = string.Empty;

        public bool IsReturned { get; set; }

        public string DeliveryStatus { get; set; } = string.Empty;
    }
}