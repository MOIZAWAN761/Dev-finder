import React from "react";
import { useParams } from "react-router-dom";
import developers from "../data/dev";
import { Errorpage } from "./errorpage";

export const DetailPage = () => {
  const { id } = useParams(); // Destructure from params
  const user = developers.find((dev) => dev.id === parseInt(id)); // Match ID as number

  if (!user) {
    return <Errorpage />;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <section className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center">
        <img
          src={user.devimg}
          alt={`Developer ${user.name}`}
          className="w-32 h-32 rounded-full border-4 border-blue-300 mb-4"
        />
        <h2 className="text-2xl font-semibold text-gray-800 mb-1">
          {user.name}
        </h2>
        <p className="text-gray-600">{user.email}</p>
        <p className="text-gray-500 text-sm">{user.location}</p>
        <a
          href={user.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-blue-600 hover:underline"
        >
          GitHub Profile
        </a>
      </section>

      <main className="mt-8 bg-gray-50 rounded-lg p-6 shadow-sm">
        <h3 className="text-xl font-bold text-gray-700 mb-4">
          Personal Details
        </h3>
        <ul className="text-gray-800 space-y-2">
          <li>
            <strong>Age:</strong> {user.age}
          </li>
          <li>
            <strong>Skill:</strong> {user.skill}
          </li>
          <li>
            <strong>Language:</strong> {user.language}
          </li>
          <li>
            <strong>Experience:</strong> {user.experience} years
          </li>
          <li>
            <strong>Bio:</strong> {user.bio}
          </li>
        </ul>
      </main>
    </div>
  );
};
