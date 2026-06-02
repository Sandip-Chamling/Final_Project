using MyApi.Models;

namespace MyApi.Services
{
    public interface ITrendService
    {
        Task<List<TrendResponse>> GetTrendAnalysis(int placeId);
        Task<List<EventImpact>> GetEventImpact(int eventId);
    }
}