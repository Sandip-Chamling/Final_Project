using MyApi.Models;

namespace MyApi.Services
{
    public interface ITrendService
    {
        Task<List<TrendResponse>> GetTrendAnalysis(int placeId);
    }
}