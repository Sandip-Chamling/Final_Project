import { useState, useEffect } from "react";
import PlaceDropdown from "../Components/PlaceDropdown";

export default function EventPage() {

  const [selectedEventId, setSelectedEventId] = useState(null);
  const [eventList, setEventList] = useState([]);
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [eventDescription, setEventDescription] = useState("");

  // =========================
  // LOAD EVENTS
  // =========================
  useEffect(() => {

    const fetchEvents = async () => {
      try {

        const response = await fetch(
          `https://localhost:7034/api/Prediction/get-events`
        );

        const data = await response.json();
        setEventList(data);

      } catch (error) {
        console.error(error);
      }
    };

    fetchEvents();

  }, []);

  // =========================
  // FETCH EVENT DETAILS
  // =========================
  const fetchEventDetails = async (eventId) => {

    try {

      setLoading(true);

      const response = await fetch(
        `https://localhost:7034/api/Trend/get-event-impact?eventId=${eventId}`
      );

      const data = await response.json();

      setEventData(data);

      // extract description from first row
      if (data && data.length > 0) {
        setEventDescription(data[0].description);
      } else {
        setEventDescription("");
      }

      setLoading(false);

    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // =========================
  // HANDLE CHANGE
  // =========================
  const handleChange = (value) => {
    setSelectedEventId(value);
    fetchEventDetails(value);
  };

  // =========================
  // IMPACT LEVEL FUNCTION
  // =========================
  const getImpactLevel = (score) => {

    if (score > 8)
      return { text: "Very High 🔴", color: "text-red-600" };

    if (score > 6)
      return { text: "High 🟠", color: "text-orange-500" };

    if (score > 2.5)
      return { text: "Medium 🟡", color: "text-yellow-500" };

    return { text: "Low 🟢", color: "text-green-600" };
  };

  return (
    <div className="p-6">

      {/* HEADER */}
      <h2 className="text-2xl font-bold mb-4">
        🎉 Event Impact Analysis
      </h2>

      {/* DROPDOWN */}
      <div className="flex gap-3 mb-4">

        <PlaceDropdown
          value={selectedEventId}
          onChange={handleChange}
          options={eventList}
        />

      </div>

      {/* DESCRIPTION */}
      {eventDescription && (
        <div className="bg-blue-50 border border-blue-200 p-3 rounded mb-4">
          <p className="font-semibold text-blue-700">
            📢 Event Description
          </p>
          <p>{eventDescription}</p>
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="p-4 text-blue-600 font-semibold">
          Loading event details...
        </div>
      )}

      {/* TABLE */}
      {!loading && eventData.length > 0 && (
        <div className="bg-white p-4 rounded shadow">

          <h4 className="font-semibold mb-3">
            Affected Places
          </h4>

          <table className="w-full border">

            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Place</th>
                {/* <th className="border p-2">Impact Factor</th> */}
                <th className="border p-2">Impact Level</th>
              </tr>
            </thead>

            <tbody>

              {eventData.map((p, i) => {

                const level = getImpactLevel(p.impactScore);

                return (
                  <tr key={i}>
                    <td className="border p-2">{p.place}</td>
                    {/* <td className="border p-2">{p.impactfactor}</td> */}

                    <td className={`border p-2 font-semibold ${level.color}`}>
                      {level.text}
                    </td>
                  </tr>
                );
              })}

            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}