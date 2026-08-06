import React from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import CityTable from "./Components/CityTable";
import WeatherPage from "./Components/WeatherPage";
import Navbar from "./Components/Navbar";

// ScrollToTop component to reset scroll position to top on page change
function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="relative bg-[#f8fafc] text-slate-950 min-h-screen selection:bg-blue-600 selection:text-white font-sans overflow-x-hidden">
        {/* STICKY TOP NAVBAR */}
        <Navbar />

        {/* Routes Container */}
        <main className="relative z-10 pb-16">
          <Routes>
            <Route path="/" element={<CityTable />} />
            <Route path="/weather/:lat/:lon" element={<WeatherPage />} />
          </Routes>
        </main>1
      </div>
    </Router>
  );
}

export default App;





