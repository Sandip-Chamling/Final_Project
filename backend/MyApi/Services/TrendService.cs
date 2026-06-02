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

            if (data == null || data.Count == 0)
                return new List<TrendResponse>();

            // STEP 1: Extract CrowdScore
            var points = data.Select(x => (double)x.CrowdScore).ToList();

            // STEP 2: Run K-Means
            var kmeans = new KMeans(3);
            var labels = kmeans.Fit(points);

            // STEP 3: Order clusters by centroid value (LOW → HIGH)
            var centroids = kmeans.GetCentroids()
                                   .Select((value, index) => new { value, index })
                                   .OrderBy(x => x.value)
                                   .ToList();

            // STEP 4: Map original cluster → semantic label
            string GetLabel(int clusterId)
            {
                int rank = centroids.FindIndex(c => c.index == clusterId);

                return rank switch
                {
                    0 => "Low Crowd",
                    1 => "Medium Crowd",
                    2 => "High Crowd",
                    _ => "Unknown"
                };
            }

            // STEP 5: Build response
            for (int i = 0; i < data.Count; i++)
            {
                data[i].ClusterLabel = GetLabel(labels[i]);
            }

            return data.Select(x => new TrendResponse
            {
                DayOfWeek = x.DayOfWeek,
                TimeSlot = x.TimeSlot,
                CrowdScore = x.CrowdScore,
                Cluster = x.ClusterLabel
            }).ToList();
        }

        public async Task<List<EventImpact>> GetEventImpact(int eventId)
        {
            return await _repo.GetEventImpact(eventId)
                   ?? new List<EventImpact>();
        }

    }
}



/*using MyApi.Models;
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
}*/