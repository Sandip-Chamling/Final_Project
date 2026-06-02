namespace MyApi.Models
{
    public class EventImpact
    {
        public string? place { get; set; }

        public double? impactfactor { get; set; }

        public string? description { get; set; }
        public double? ImpactScore => impactfactor ?? 0;
    }
}
