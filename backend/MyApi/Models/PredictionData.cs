namespace MyApi.Models
{
    public class PredictionData
    {
        public int PlaceId { get; set; }
        public int CrowdScore { get; set; }
        public int EventImpact { get; set; }
        public string?  EventName { get; set; }
    }
}
