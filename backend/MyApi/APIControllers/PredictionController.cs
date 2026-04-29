using Microsoft.AspNetCore.Mvc;
using MyApi.Services;

namespace MyApi.APIControllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PredictionController : ControllerBase
    {
        private readonly IPredictionService _service;

        public PredictionController(IPredictionService service)
        {
            _service = service;
        }

        [HttpGet("get-prediction")]
        public async Task<IActionResult> GetPrediction(int placeId, string date, string timeSlot)
        {
            var result = await _service.GetFinalPrediction(placeId, date, timeSlot);
            return Ok(result);
        }
    }
}
