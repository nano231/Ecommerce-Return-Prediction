namespace EcommerceBackend.DTOs
{
    public class DashboardSummaryDto
    {
        public int Customers { get; set; }

        public int Products { get; set; }

        public int Records { get; set; }

        public string Rating { get; set; } = "0.00";
    }
}
