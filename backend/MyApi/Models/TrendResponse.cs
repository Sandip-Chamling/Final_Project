namespace MyApi.Models
{
    public class TrendResponse
    {
        public string DayOfWeek { get; set; }

        public string TimeSlot { get; set; }

        public int CrowdScore { get; set; }

        public string Cluster { get; set; }
    }
}
