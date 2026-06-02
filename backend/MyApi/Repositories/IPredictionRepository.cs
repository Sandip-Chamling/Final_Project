using MyApi.Models;
using MyApi.MyProject;

namespace MyApi.Repositories
{
    public interface IPredictionRepository
    {
        Task<PredictionData> GetPredictionData(int placeId, string date, string timeSlot);
        Task<RecommendationData> GetRecommendation(int placeId, string date, int baseScore, string timeSlot);
        Task<List<Dropdown>> GetEvents();
        Task<List<Dropdown>> GetPlaces();
    }
}
