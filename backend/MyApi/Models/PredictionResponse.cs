namespace MyApi.Models
{
    public class PredictionResponse
    {
        public int PlaceId { get; set; }
        public double FinalScore { get; set; }
        public double CrowdScore { get; set; }
        public double EventImpact { get; set; }
        public string?  EventName { get; set; }
        public string Recommendation { get; set; }
        public string Suggestion { get; set; }
    }
}
