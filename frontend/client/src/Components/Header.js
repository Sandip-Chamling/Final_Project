import { useEffect, useState } from "react";

export default function Header() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const i = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  return (
    <div className="bg-green-600 text-white shadow px-6 py-3 flex justify-between items-center">
      <h2 className="text-lg font-semibold">
        Crowd Prediction Dashboard
      </h2>

      <div className="text-sm text-white-900">
        {time.toLocaleDateString()} | {time.toLocaleTimeString()}
      </div>
    </div>
  );
}