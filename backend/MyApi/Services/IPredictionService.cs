using MyApi.Models;

namespace MyApi.Services
{
    public interface IPredictionService
    {
        Task<PredictionResponse> GetFinalPrediction(int placeId, string date, string timeSlot);
        Task<RecommendationData> GetRecommendation(int placeId, string date, int baseScore, string timeSlot);
        Task<List<Dropdown>> GetEvents();
        Task<List<Dropdown>> GetPlaces();

    }
}
