// import { useEffect, useState } from "react";

// import PlaceDropdown from "../Components/PlaceDropdown";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   Tooltip,
//   CartesianGrid,
//   ResponsiveContainer,
//   BarChart,
//   Bar
// } from "recharts";

// export default function TrendPage() {

//   const [placeId, setPlaceId] = useState(1);

//   const [data, setData] = useState([]);

//   const places = [
//     { id: 1, name: "Pashupatinath Temple" },
//     { id: 2, name: "Asan Market" },
//     { id: 3, name: "Godawari Park" },
//     { id: 4, name: "Kalanki Bus Park" },
//     { id: 5, name: "Civil Mall" }
//   ];

//   // 🔥 Fetch trend analysis
//   const fetchTrend = async (id) => {

//     try {

//       const response = await fetch(
//         `https://localhost:7034/api/Trend/get-trend?placeId=${id}`
//       );

//       const result = await response.json();

//       console.log(result);

//       setData(result);

//     } catch (error) {
//       console.error(error);
//     }
//   };

//   // 🔥 Auto load
//   useEffect(() => {

//     if (placeId) {
//       fetchTrend(placeId);
//     }

//   }, [placeId]);
  

//   return (
//     <div className="p-6">

//       {/* HEADER */}
//       <h2 className="text-3xl font-bold mb-6">
//         📊 Crowd Trend Analysis
//       </h2>

//       {/* INPUT SECTION */}
//       <div className="bg-white p-5 rounded shadow max-w-xl mb-6">

//         <PlaceDropdown
//           value={placeId}
//           onChange={setPlaceId}
//           options={places}
//         />

//       </div>

//       {/* LINE CHART */}
//       <div className="bg-white p-4 rounded shadow mb-8">

//         <h3 className="text-xl font-semibold mb-4">
//           Day-wise Crowd Trend
//         </h3>

//         <ResponsiveContainer width="100%" height={300}>

//           <LineChart data={data}>

//             <CartesianGrid strokeDasharray="3 3" />

//             <XAxis dataKey="dayOfWeek" />

//             <YAxis />

//             <Tooltip />

//             <Line
//               type="monotone"
//               dataKey="crowdScore"
//               stroke="#2563eb"
//               strokeWidth={3}
//             />

//           </LineChart>

//         </ResponsiveContainer>

//       </div>

//       {/* BAR CHART */}
//       <div className="bg-white p-4 rounded shadow mb-8">

//         <h3 className="text-xl font-semibold mb-4">
//           Time-slot Crowd Pattern
//         </h3>

//         <ResponsiveContainer width="100%" height={300}>

//           <BarChart data={data}>

//             <CartesianGrid strokeDasharray="3 3" />

//             <XAxis dataKey="dayOfWeek" />

//             <YAxis />

//             <Tooltip />

//             <Bar
//               dataKey="crowdScore"
//               fill="#16a34a"
//             />

//           </BarChart>

//         </ResponsiveContainer>

//       </div>

//       {/* CLUSTER TABLE */}
//       <div className="bg-white p-4 rounded shadow">

//         <h3 className="text-xl font-semibold mb-4">
//           K-Means Cluster Analysis
//         </h3>

//         <table className="w-full border">

//           <thead className="bg-gray-100">

//             <tr>

//               <th className="border p-2">
//                 Day
//               </th>

//               <th className="border p-2">
//                 Time Slot
//               </th>

//               <th className="border p-2">
//                 Crowd Score
//               </th>

//               <th className="border p-2">
//                 Cluster
//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {data.map((item, index) => (

//               <tr key={index}>

//                 <td className="border p-2">
//                   {item.dayOfWeek}
//                 </td>

//                 <td className="border p-2">
//                   {item.timeSlot}
//                 </td>

//                 <td className="border p-2">
//                   {item.crowdScore}
//                 </td>

//                 <td className="border p-2 font-semibold">

//                   {item.cluster === "High Crowd" && (
//                     <span className="text-red-600">
//                       🔴 {item.cluster}
//                     </span>
//                   )}

//                   {item.cluster === "Medium Crowd" && (
//                     <span className="text-yellow-600">
//                       🟡 {item.cluster}
//                     </span>
//                   )}

//                   {item.cluster === "Low Crowd" && (
//                     <span className="text-green-600">
//                       🟢 {item.cluster}
//                     </span>
//                   )}

//                 </td>

//               </tr>

//             ))}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// }

import { useEffect, useState } from "react";

import PlaceDropdown from "../Components/PlaceDropdown";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";

export default function TrendPage() {

  const [placeId, setPlaceId] = useState(1);

  const [rawData, setRawData] = useState([]);
  const [dayData, setDayData] = useState([]);
  const [timeData, setTimeData] = useState([]);
  const [loading, setLoading] = useState(false);

  const places = [
    { id: 1, name: "Pashupatinath Temple" },
    { id: 2, name: "Asan Market" },
    { id: 3, name: "Godawari Park" },
    { id: 4, name: "Kalanki Bus Park" },
    { id: 5, name: "Civil Mall" }
  ];

  // 🔥 FETCH + TRANSFORM DATA
  const fetchTrend = async (id) => {

    try {
      setLoading(true);

      const response = await fetch(
        `https://localhost:7034/api/Trend/get-trend?placeId=${id}`
      );

      const result = await response.json();

      console.log(result);

      // =========================
      // 📊 DAY WISE AGGREGATION
      // =========================
      const dayMap = {};
      const timeMap = {};

      result.forEach((item) => {

        // Day aggregation
        if (!dayMap[item.dayOfWeek]) {
          dayMap[item.dayOfWeek] = 0;
        }
        dayMap[item.dayOfWeek] += item.crowdScore;

        // Time-slot aggregation
        if (!timeMap[item.timeSlot]) {
          timeMap[item.timeSlot] = 0;
        }
        timeMap[item.timeSlot] += item.crowdScore;
      });

      const dayTrend = Object.keys(dayMap).map((key) => ({
        day: key,
        score: dayMap[key]
      }));

      const timeTrend = Object.keys(timeMap).map((key) => ({
        time: key,
        score: timeMap[key]
      }));

      setRawData(result);
      setDayData(dayTrend);
      setTimeData(timeTrend);

      setLoading(false);

    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  // 🔥 AUTO LOAD
  useEffect(() => {
    if (placeId) {
      fetchTrend(placeId);
    }
  }, [placeId]);

  // 🔥 LOADING UI
  if (loading) {
    return (
      <div className="p-6 text-xl font-semibold">
        📊 Loading trend analysis...
      </div>
    );
  }

  return (
    <div className="p-6">

      {/* HEADER */}
      <h2 className="text-3xl font-bold mb-6">
        📊 Crowd Trend Analysis
      </h2>

      {/* PLACE SELECT */}
      <div className="bg-white p-5 rounded shadow max-w-xl mb-6">
        <PlaceDropdown
          value={placeId}
          onChange={setPlaceId}
          options={places}
        />
      </div>

      {/* ========================= */}
      {/* 📈 DAY TREND LINE CHART */}
      {/* ========================= */}
      <div className="bg-white p-4 rounded shadow mb-8">

        <h3 className="text-xl font-semibold mb-4">
          Day-wise Crowd Trend
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dayData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="score"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* ========================= */}
      {/* ⏰ TIME SLOT BAR CHART */}
      {/* ========================= */}
      <div className="bg-white p-4 rounded shadow mb-8">

        <h3 className="text-xl font-semibold mb-4">
          Time-slot Crowd Pattern
        </h3>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={timeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="score" fill="#16a34a" />
          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* ========================= */}
      {/* 🧠 CLUSTER TABLE */}
      {/* ========================= */}
      <div className="bg-white p-4 rounded shadow">

        <h3 className="text-xl font-semibold mb-4">
          K-Means Cluster Analysis
        </h3>

        <table className="w-full border">

          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Day</th>
              <th className="border p-2">Time Slot</th>
              <th className="border p-2">Crowd Score</th>
              <th className="border p-2">Cluster</th>
            </tr>
          </thead>

          <tbody>
            {rawData.map((item, index) => (
              <tr key={index}>

                <td className="border p-2">
                  {item.dayOfWeek}
                </td>

                <td className="border p-2">
                  {item.timeSlot}
                </td>

                <td className="border p-2">
                  {item.crowdScore}
                </td>

                <td className="border p-2 font-semibold">

                  <span
                    className={
                      item.cluster === "High Crowd"
                        ? "text-red-600"
                        : item.cluster === "Medium Crowd"
                        ? "text-yellow-600"
                        : "text-green-600"
                    }
                  >
                    {item.cluster === "High Crowd" && "🔴 "}
                    {item.cluster === "Medium Crowd" && "🟡 "}
                    {item.cluster === "Low Crowd" && "🟢 "}
                    {item.cluster}
                  </span>

                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}