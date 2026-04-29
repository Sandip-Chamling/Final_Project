using MyApi.Models;
using MyApi.MyProject;

namespace MyApi.Repositories
{
    public interface IPredictionRepository
    {
        Task<PredictionData> GetPredictionData(int placeId, string date, string timeSlot);
    }
}
