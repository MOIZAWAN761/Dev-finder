import React, { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

function App() {
  const [dark, setDark] = useState(false);

  // Check localStorage on first render
  useEffect(() => {
    const storedTheme = localStorage.getItem("darkMode");
    if (storedTheme === "true") {
      setDark(true);
      document.documentElement.classList.add("dark");
    } else {
      setDark(false);
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // When dark changes, update HTML and localStorage
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true"); // Store as string
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false"); // Store as string
    }
  }, [dark]);

  const toggleDarkMode = () => {
    setDark((prev) => !prev);
  };

  return (
    <div className="min-h-screen transition-colors duration-300 bg-gray-100 dark:bg-gray-900">
      {/* Provide toggle + dark state to child pages */}
      <Outlet context={{ toggleDarkMode, dark }} />
    </div>
  );
}

export default App;
