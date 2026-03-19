
using Npgsql;
using Dapper;
namespace MyApi.MyProject
{
   
         
    public class UserService
    {
        private readonly IConfiguration _configuration;

        public UserService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task<List<ATTuser>> GetUserDetails()
        {
            var connectionString = _configuration.GetConnectionString("DefaultConnection");

            await using var connection = new NpgsqlConnection(connectionString);
            await connection.OpenAsync();

            // Call your PostgreSQL function
            var users = await connection.QueryAsync<ATTuser>(
                "SELECT * FROM public.get_user_detail();"
            );

            return users.ToList();
        }
    }
}
