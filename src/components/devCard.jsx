import React from "react";
import { useNavigate } from "react-router-dom";
import developers from "../data/dev";

export const DevCard = ({ devImg, name, id, skill, searchitem }) => {
  const navigate = useNavigate();

  const handledata = (id) => {
    const obj = developers.find((developer) => developer.id == id);
    navigate(`/users/${id}`, { state: obj });
  };

  const highlightMatch = (text, keyword) => {
    if (!keyword) return text;

    const lowerText = text.toLowerCase();
    const lowerKeyword = keyword.toLowerCase();
    const matchIndex = lowerText.indexOf(lowerKeyword);

    if (matchIndex === -1) return text;

    const before = text.slice(0, matchIndex);
    const match = text.slice(matchIndex, matchIndex + keyword.length);
    const after = text.slice(matchIndex + keyword.length);

    return (
      <>
        {before}
        <span className="bg-yellow-200 dark:bg-yellow-600 text-yellow-800 dark:text-yellow-100 font-bold px-1 rounded">
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 w-72 mx-auto text-center hover:scale-105 transition-all duration-300">
      <img
        src={devImg}
        alt={`Developer ${name}`}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-blue-200 dark:border-blue-600"
      />

      <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
        Name: {highlightMatch(name, searchitem)}
      </h3>
      <p className="text-gray-600 dark:text-gray-300 mt-2">
        ID: <span className="font-medium">{id}</span>
      </p>
      <p className="text-gray-600 dark:text-gray-300">
        Skill:{" "}
        <span className="text-blue-600 dark:text-blue-400 font-semibold">
          {highlightMatch(skill, searchitem)}
        </span>
      </p>

      <button
        onClick={() => handledata(id)}
        className="mt-4 text-white bg-blue-500 px-4 py-2 rounded-md hover:bg-blue-600 dark:bg-blue-600 dark:hover:bg-blue-700 transition-colors duration-300"
      >
        See more details
      </button>
    </div>
  );
};