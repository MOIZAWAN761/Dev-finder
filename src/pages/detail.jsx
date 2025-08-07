import React from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { Errorpage } from "./errorpage";

export const DetailPage = () => {
  const location = useLocation();
  const user = location.state;

  if (!user) {
    return <Errorpage />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-300">
      <div className="max-w-4xl mx-auto p-6">
        <Link
          to="/"
          className="inline-flex items-center mb-6 text-blue-600 dark:text-blue-400 hover:underline transition-colors duration-300"
        >
          ← Back to Home
        </Link>
        
        <section className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 flex flex-col items-center transition-colors duration-300">
          <img
            src={user.devimg}
            alt={`${user.name}'s profile`}
            className="w-32 h-32 rounded-full border-4 border-blue-300 dark:border-blue-500 mb-4 object-cover"
          />
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-1">
            {user.name}
          </h2>
          <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {user.location}
          </p>
          <a
            href={user.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-blue-600 dark:text-blue-400 hover:underline transition-colors duration-300"
          >
            GitHub Profile
          </a>
        </section>

        <main className="mt-8 bg-gray-100 dark:bg-gray-700 rounded-lg p-6 shadow-sm transition-colors duration-300">
          <h3 className="text-xl font-bold text-gray-700 dark:text-gray-100 mb-4">
            Personal Details
          </h3>
          <ul className="text-gray-800 dark:text-gray-200 space-y-2">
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
    </div>
  );
};