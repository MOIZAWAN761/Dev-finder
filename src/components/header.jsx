// import React from "react";
// import developers from "../data/dev";

// export const Header = ({ setSearchitem, setskill }) => {
//   const skills = [...new Set(developers.map((dev) => {  return dev.skill;}))];
//   function handleinput(value) {
//     setSearchitem(value);
//   }

//   return (
//     <div className="bg-white shadow-md p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
//       <h1 className="text-2xl font-bold text-blue-700">DEV FINDER</h1>

//       <input
//         onChange={(e) => handleinput(e.target.value)}
//         type="text"
//         placeholder="Enter Developer Name"
//         className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
//       />

//       <select
//         className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-48"
//         onChange={(e) => {
//           setskill(e.target.value);
//         }}
//       >

//           <option value="">Filter by Skill</option>
//           <option value="">All</option>
//           {skills.map((skill) => (
//             <option key={skill} value={skill}>
//               {skill}
//             </option>
//           ))}

//       </select>
//     </div>
//   );
// };

import React, { useState } from "react";
import developers from "../data/dev";

export const Header = ({ setSearchitem, setSkill, setStack ,toggleDarkMode}) => {
  const categories = [...new Set(developers.map((dev) => dev.skill))];

  const [selectedCategory, setSelectedCategory] = useState("");

  const filteredStacks = developers
    .filter((dev) => dev.skill === selectedCategory)
    .map((dev) => dev.stack);

  const uniqueStacks = [...new Set(filteredStacks)];

  return (
    <div className="bg-white shadow-md p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
      <h1 className="text-2xl font-bold text-blue-700">DEV FINDER</h1>

      <input
        onChange={(e) => setSearchitem(e.target.value)}
        type="text"
        placeholder="Enter Developer Name"
        className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-64"
      />

      <select
        onChange={(e) => {
          setSelectedCategory(e.target.value);
          setSkill(e.target.value);
          setStack(""); // Reset stack on category change
        }}
        className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-48"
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
          className="border border-gray-300 rounded-lg px-4 py-2 w-full sm:w-48"
        >
          <option value="">All Stacks</option>
          {uniqueStacks.map((stack) => (
            <option key={stack} value={stack}>
              {stack}
            </option>
          ))}
        </select>
      )}
      <button className="flex items-center gap-2 text-gray-700 dark:text-gray-200 cursor-pointer hover:text-black dark:hover:text-white transition-colors duration-300" onClick={toggleDarkMode}>
        <img
          src="/public/night-mode.png"
          alt="Dark mode"
          className="w-6 h-6 object-contain"
        />
        Dark mode
      </button>
    </div>
  );
};
