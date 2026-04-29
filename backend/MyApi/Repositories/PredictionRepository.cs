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
            // ✅ Convert to Date only
            DateTime parsedDate = DateTime.Parse(date).Date;

            var query = @"SELECT * FROM get_prediction_data(@placeId, @date::date, @timeSlot)";

            return await _db.QueryFirstOrDefaultAsync<PredictionData>(query, new
            {
                placeId,
                date = parsedDate,
                timeSlot
            });
        }
    }
}
