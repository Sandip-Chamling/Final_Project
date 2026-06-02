using MyApi.Models;
using MyApi.MyProject;
using System.Data;
using Dapper;

namespace MyApi.Repositories
{
    public class PredictionRepository : IPredictionRepository
    {
        private readonly IDbConnection _db;

        public PredictionRepository(IDbConnection db)
        {
            _db = db;
        }

        public async Task<PredictionData> GetPredictionData(int placeId, string date, string timeSlot)
        {
         
            DateTime parsedDate = DateTime.Parse(date).Date;

            var query = @"SELECT * FROM get_prediction_data(@placeId, @date::date, @timeSlot)";

            return await _db.QueryFirstOrDefaultAsync<PredictionData>(query, new
            {
                placeId,
                date = parsedDate,
                timeSlot
            });
        }

        public async Task<RecommendationData> GetRecommendation(int placeId, string date, int baseScore, string timeSlot)
        {

            DateTime parsedDate = DateTime.Parse(date).Date;

            var query = @"SELECT * FROM get_recommendation_slots_new(@placeId, @date::date, @baseScore,@timeSlot)";

            return await _db.QueryFirstOrDefaultAsync<RecommendationData>(query, new
            {
                placeId,
                date = parsedDate,
                baseScore,
                timeSlot
            });
        }
    }
}
