//


import React from "react";
import { Link } from "react-router-dom";

export const DevCard = ({ devImg, name, id, skill, searchitem }) => {
  // Highlight function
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
        <span className="bg-yellow-200 font-bold">{match}</span>
        {after}
      </>
    );
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-6 w-72 mx-auto text-center hover:scale-105 transition-transform duration-300">
      <Link to={`/users/${id}`}>
        <img
          src={devImg}
          alt={`Developer ${id} image`}
          className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-blue-200"
        />
      </Link>
      <h3 className="text-xl font-semibold text-gray-800">
        Name: {highlightMatch(name, searchitem)}
      </h3>
      <p className="text-gray-600 mt-2">
        ID: <span className="font-medium">{id}</span>
      </p>
      <p className="text-gray-600">
        Skill:{" "}
        <span className="text-blue-600 font-semibold">
          {highlightMatch(skill, searchitem)}
        </span>
      </p>
    </div>
  );
};
