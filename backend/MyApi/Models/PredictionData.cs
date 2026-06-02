namespace MyApi.Models
{
    public class PredictionData
    {
        public int PlaceId { get; set; }
        public int CrowdScore { get; set; }
        public int EventImpact { get; set; }
        public string?  EventName { get; set; }
    }

    public class RecommendationData
    {
        public string? timeslot { get;set; }
        public int? crowdscore { get; set; }
        public string? recommendation_day { get; set; }

    }


}
