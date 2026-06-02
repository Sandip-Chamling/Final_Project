namespace MyApi.Models
{
    public class TrendData
    {
        public string DayOfWeek { get; set; }

        public string TimeSlot { get; set; }

        public int CrowdScore { get; set; }

        // K-Means Result
        public string ClusterLabel { get; set; }
    }
}
