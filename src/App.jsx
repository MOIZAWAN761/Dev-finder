import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

function App() {
  const [dark, setDark] = useState(false);

  // Load saved mode from localStorage on first render
  useEffect(() => {
    const savedMode = localStorage.getItem("dark");
    if (savedMode !== null) {
      setDark(JSON.parse(savedMode)); // Convert "true"/"false" string to boolean
    }
  }, []);

  // Save mode to localStorage on every change
  useEffect(() => {
    localStorage.setItem("dark", JSON.stringify(dark));
  }, [dark]);

  // Toggle dark mode
  const toggleDarkMode = () => setDark(!dark);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white transition-colors duration-300">
        <Outlet context={{ toggleDarkMode }} />
      </div>
    </div>
  );
}

export default App;