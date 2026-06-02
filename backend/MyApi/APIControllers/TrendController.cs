using Microsoft.AspNetCore.Mvc;
using MyApi.Services;

namespace MyApi.APIControllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TrendController : ControllerBase
    {
        private readonly ITrendService _service;

        public TrendController(ITrendService service)
        {
            _service = service;
        }

        [HttpGet("get-trend")]
        public async Task<IActionResult> GetTrend(int placeId)
        {
            var result = await _service.GetTrendAnalysis(placeId);

            return Ok(result);
        }
    }
}