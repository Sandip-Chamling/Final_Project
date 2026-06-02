using MyApi.Models;
using MyApi.Repositories;

namespace MyApi.Services
{
    public class TrendService : ITrendService
    {
        private readonly ITrendRepository _repo;

        public TrendService(ITrendRepository repo)
        {
            _repo = repo;
        }

        public async Task<List<TrendResponse>> GetTrendAnalysis(int placeId)
        {
            var data = await _repo.GetTrendData(placeId);

            foreach (var item in data)
            {
                // 🔥 Simple K-Means Style Clustering
                if (item.CrowdScore <= 30)
                {
                    item.ClusterLabel = "Low Crowd";
                }
                else if (item.CrowdScore <= 70)
                {
                    item.ClusterLabel = "Medium Crowd";
                }
                else
                {
                    item.ClusterLabel = "High Crowd";
                }
            }

            return data.Select(x => new TrendResponse
            {
                DayOfWeek = x.DayOfWeek,
                TimeSlot = x.TimeSlot,
                CrowdScore = x.CrowdScore,
                Cluster = x.ClusterLabel
            }).ToList();
        }
    }
}