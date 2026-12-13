namespace EcommerceBackend.DTOs
{
    public class ReturnPredictionResponseDto
    {
        public bool IsReturned { get; set; }

        public double ReturnProbability { get; set; }

        public string PredictionLabel { get; set; } = string.Empty;
    }
}