using MyApi.Models;
using MyApi.MyProject;

namespace MyApi.Repositories
{
    public interface ITrendRepository
    {
        Task<List<TrendData>> GetTrendData(int placeId);
        Task<List<EventImpact>> GetEventImpact(int eventId);
    }
}
