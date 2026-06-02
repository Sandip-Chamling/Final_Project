import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import Header from "./Components/Header";
import Footer from "./Components/Footer";

import HomePage from "./Pages/HomePage";
import TrendPage from "./Pages/TrendPage";
import EventPage from "./Pages/EventPage";

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen">
        
        {/* SIDEBAR */}
        <Sidebar />

        {/* RIGHT SIDE */}
        <div className="flex flex-col flex-1">
          
          {/* HEADER */}
          <Header />

          {/* ✅ SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-100">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/trend" element={<TrendPage />} />
              <Route path="/event" element={<EventPage />} />
            </Routes>
          </div>

          {/* FOOTER */}
          <Footer />

        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;