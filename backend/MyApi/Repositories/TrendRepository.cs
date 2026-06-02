using MyApi.Models;
using MyApi.MyProject;
using System.Data;
using Dapper;

namespace MyApi.Repositories
{
    public class TrendRepository : ITrendRepository
    {
        private readonly IDbConnection _db;

        public TrendRepository(IDbConnection db)
        {
            _db = db;
        }

        public async Task<List<TrendData>> GetTrendData(int placeId)
        {
            var query = @"SELECT * FROM get_trend_analysis(@placeId)";

            var result = await _db.QueryAsync<TrendData>(query, new
            {
                placeId
            });

            return result.ToList();
        }
    }
}
