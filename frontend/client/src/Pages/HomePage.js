import { useState, useEffect } from "react";
import PlaceDropdown from "../Components/PlaceDropdown";

export default function HomePage() {
  const [result, setResult] = useState(null);
  const [recoData, setRecoData] = useState(null);

  const [placeId, setPlaceId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [places, setPlaces] = useState([]);

  // const places = [
  //   { id: 1, name: "Pashupatinath Temple" },
  //   { id: 2, name: "Asan Market" },
  //   { id: 3, name: "Godawari Park" },
  //   { id: 4, name: "Kalanki Bus Park" },
  //   { id: 5, name: "Civil Mall" }
  // ];

  useEffect(() => {

    const fetchEvents = async () => {
      try {

        const response = await fetch(
          `https://localhost:7034/api/Prediction/get-places`
        );

        const data = await response.json();
        setPlaces(data);

      } catch (error) {
        console.error(error);
      }
    };

    fetchEvents();

  }, []);
  // Convert time into slot
  const getTimeSlot = (time) => {
    const [hours] = time.split(":").map(Number);
  
    // 5 AM - 10:59 AM
    if (hours >= 5 && hours < 11) {
      return "Morning";
    }
  
    // 11 AM - 2:59 PM
    if (hours >= 11 && hours < 15) {
      return "Midday";
    }
  
    // 3 PM - 6:59 PM
    if (hours >= 15 && hours < 19) {
      return "Evening";
    }
  
    // Remaining time
    return "Night";
  };

  // Crowd level
  const getCrowdLevel = (score) => {
    if (score >= 70) return "High 🔴";
    if (score >= 40) return "Medium 🟡";

    return "Low 🟢";
  };

  // Recommendation message
  const getRecommendation = (score) => {
    if (score >= 70) return "Avoid peak hours, visit early morning 🌅";
    if (score >= 40) return "Moderate crowd, manageable 👍";

    return "Best time to visit 🟢";
  };

  // Prediction API
  const handleSearch = async () => {
    if (!placeId || !date || !time) {
      alert("Please select place, date and time!");
      return;
    }

    const timeSlot = getTimeSlot(time);

    try {
      const response = await fetch(
        `https://localhost:7034/api/Prediction/get-prediction?placeId=${placeId}&date=${date}&timeSlot=${timeSlot}`
      );

      const data = await response.json();

      console.log("Prediction Response:", data);

      setResult({
        placeId: data.placeId,
        crowdScore: data.crowdScore,
        eventImpact: data.eventImpact,
        eventName: data.eventName,
        finalScore: data.finalScore,
        level: getCrowdLevel(data.finalScore),
        recommendation: getRecommendation(data.finalScore),
        reason: data.eventName
        ? `Based on historical crowd patterns and festival/event impact analysis.\nEvent: ${data.eventName}`
        : "Based on historical crowd patterns analysis"
        });

    } catch (error) {
      console.error(error);
      alert("Failed to fetch prediction from server!");
    }
  };

  // Recommendation API
  useEffect(() => {

    const fetchRecommendation = async () => {
      const timeSlot = getTimeSlot(time);
      if (result) {
        try {
          const response = await fetch(
            `https://localhost:7034/api/Prediction/get-recommendation?placeId=${placeId}&date=${date}&baseScore=${result?.crowdScore}&timeSlot=${timeSlot}`
          );

          const data = await response.json();

          console.log("Recommendation Response:", data);

          setRecoData({
            timeSlot: data.timeslot,
            crowdScore: data.crowdscore,
            recommendationDay: data.recommendation_day,
          });

        } catch (error) {
          console.error(error);
        }
      }
    };

    fetchRecommendation();

  }, [result]);

  return (
    <div className="p-6">

      {/* HEADER */}
      <h2 className="text-2xl font-bold mb-6">
        🏠 Crowd Prediction Dashboard
      </h2>

      {/* INPUT SECTION */}
      <div className="bg-white p-5 rounded shadow grid gap-4 max-w-xl">

        {/* Place */}
        <PlaceDropdown
          value={placeId}
          onChange={setPlaceId}
          options={places}
        />

        {/* Date */}
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
        />

        {/* Time */}
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="border p-2 rounded"
        />

        {/* Button */}
        <button
          onClick={handleSearch}
          disabled={!placeId || !date || !time}
          className="bg-blue-600 disabled:bg-gray-400 text-white px-4 py-2 rounded"
        >
          Predict Crowd
        </button>
      </div>

      {/* OUTPUT */}
      {result && (
        <div className="mt-6 grid gap-4 max-w-xl">

          {/* Crowd Level */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Crowd Level</h3>
            <p className="text-lg font-semibold">{result.level}</p>
          </div>

          {/* Final Score */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Final Crowd Score</h3>
            <p>{result.finalScore}</p>
          </div>

          {/* Base Crowd */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Base Crowd Score</h3>
            <p>{result.crowdScore}</p>
          </div>

          {/* Event Impact */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Event Impact</h3>
            <p>{result.eventImpact}</p>
          </div>

          {/* Recommendation */}
          {/* <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Recommendation</h3>
            <p>{result.recommendation}</p>
          </div> */}

          {/* Reason */}
          <div className="bg-white p-4 rounded shadow">
            <h3 className="font-bold">Reason</h3>
            <p>{result.reason}</p>
          </div>

          {/* Recommended Alternative */}
          {recoData && (
            <div className="bg-green-100 p-4 rounded shadow border border-green-400">

              <h3 className="font-bold text-lg mb-2">
                ✅ Best Alternative Recommendation
              </h3>

              <p>
                <span className="font-semibold">Recommended Day:</span>{" "}
                {recoData.recommendationDay}
              </p>

              <p>
                <span className="font-semibold">Best Time Slot:</span>{" "}
                {recoData.timeSlot}
              </p>

              <p>
                <span className="font-semibold">Expected Crowd Score:</span>{" "}
                {recoData.crowdScore}
              </p>

              <p className="mt-2 text-green-700 font-medium">
                Suggested for a more comfortable visit 🌿
              </p>

            </div>
          )}

        </div>
      )}
    </div>
  );
}