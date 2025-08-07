import React, { useState } from "react";
import developers from "../data/dev";

export const Header = ({
  setSearchitem,
  setSkill,
  setStack,
  toggleDarkMode,
  dark,
}) => {
  const categories = [...new Set(developers.map((dev) => dev.skill))];
  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredStacks = developers
    .filter((dev) => dev.skill === selectedCategory)
    .map((dev) => dev.stack);

  const uniqueStacks = [...new Set(filteredStacks)];

  return (
    
      <div className="bg-white dark:bg-gray-800 shadow-md p-6 flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors duration-300 sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-700 dark:text-blue-300 transition-colors duration-300">
          DEV FINDER
        </h1>

        <input
          onChange={(e) => setSearchitem(e.target.value)}
          type="text"
          placeholder="Enter Developer Name"
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 w-full sm:w-64 bg-white dark:bg-gray-700 text-black dark:text-white placeholder-gray-500 dark:placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
        />

        <select
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setSkill(e.target.value);
            setStack("");
          }}
          className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 w-full sm:w-48 bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {selectedCategory && (
          <select
            onChange={(e) => setStack(e.target.value)}
            className="border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 w-full sm:w-48 bg-white dark:bg-gray-700 text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
          >
            <option value="">All Stacks</option>
            {uniqueStacks.map((stack) => (
              <option key={stack} value={stack}>
                {stack}
              </option>
            ))}
          </select>
        )}

        <button
          onClick={toggleDarkMode}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors duration-300 font-medium"
        >
          <span className="text-lg">{dark ? "☀️" : "🌙"}</span>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>
    
  );
};