using MyApi.Models;
using MyApi.MyProject;
using MyApi.Repositories;

namespace MyApi.Services
{
    public class PredictionService : IPredictionService
    {
        private readonly IPredictionRepository _repo;

        public PredictionService(IPredictionRepository repo)
        {
            _repo = repo;
        }

        //Conditional Dynamic Weighted Blending Algorithm
        public async Task<PredictionResponse> GetFinalPrediction(int placeId, string date, string timeSlot)
        {
            // 1️⃣ Fetch raw data from database
            var data = await _repo.GetPredictionData(placeId, date, timeSlot);

            if (data == null)
            {
                return new PredictionResponse
                {
                    PlaceId = placeId,
                    FinalScore = 0,
                    CrowdScore = 0,
                    EventImpact = 0,
                    EventName = null
                };
            }

            double baseScore = data.CrowdScore;
            double eventImpact = data.EventImpact;
            string eventName = data.EventName;

            // 2️⃣ Initialize final score
            double finalScore;

            // 3️⃣ No event → keep base score (IMPORTANT LOGIC ⭐)
            if (eventImpact == 0)
            {
                finalScore = baseScore;
            }
            else
            {
                // 4️⃣ Convert event impact into score scale
                double eventScore = eventImpact * 10;

                // 5️⃣ Dynamic weight selection (based on impact strength)
                double eventWeight;

                if (eventImpact <= 3)
                    eventWeight = 0.2;
                else if (eventImpact <= 6)
                    eventWeight = 0.3;
                else
                    eventWeight = 0.4;

                double baseWeight = 1 - eventWeight;

                // 6️⃣ Weighted blending
                finalScore = (baseScore * baseWeight) + (eventScore * eventWeight);
            }

            // 7️⃣ Return response
            return new PredictionResponse
            {
                PlaceId = placeId,
                CrowdScore = baseScore,
                EventImpact = eventImpact,
                FinalScore = Math.Round(finalScore, 2),
                EventName = eventName
            };
        }

        public async Task<RecommendationData> GetRecommendation(int placeId, string date, int baseScore, string timeSlot)
        {
            return await _repo.GetRecommendation(placeId, date, baseScore, timeSlot)
                   ?? new RecommendationData();
        }

        public async Task<List<Dropdown>> GetEvents()
        {
            return await _repo.GetEvents()
                   ?? new List<Dropdown>();
        }

        public async Task<List<Dropdown>> GetPlaces()
        {
            return await _repo.GetPlaces()
                   ?? new List<Dropdown>();
        }

    }
       
}
