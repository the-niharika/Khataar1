import React, { useState, useEffect } from "react";
import Sidebar from "./Components/Sidebar";
import Dashboard from "./Components/Dashboard";
import "./index.css";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarVisible, setSidebarVisible] = useState(true);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  return (
    <div
      className={`app-wrapper ${!sidebarVisible ? "sidebar-hidden" : ""} ${
        darkMode ? "dark-mode" : ""
      }`}
    >
      {sidebarVisible && <Sidebar darkMode={darkMode} />}
      
      {/* Dashboard now inside wrapper with class that changes on sidebar toggle */}
      <div className="dashboard-container">
        <Dashboard
          darkMode={darkMode}
          toggleDarkMode={() => setDarkMode(!darkMode)}
          toggleSidebar={() => setSidebarVisible(!sidebarVisible)}
        />
      </div>
    </div>
  );
};

export default App;
