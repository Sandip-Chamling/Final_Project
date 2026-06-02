import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Home", path: "/", icon: "🏠" },
    { name: "Trend", path: "/trend", icon: "📊" },
    { name: "Events", path: "/event", icon: "🎉" },
  ];

  return (
    <div className="w-64 bg-gray-800 text-white min-h-screen p-5">


      <div className="bg-gray-1000">
      <h1 className="text-xl font-bold mb-8">🌍 CrowdWise</h1>
      </div>
     

      <nav className="flex flex-col gap-3">
        {menu.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`p-3 rounded-lg flex items-center gap-2 transition 
              ${
                location.pathname === item.path
                  ? "bg-blue-600"
                  : "hover:bg-gray-700"
              }`}
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
}