import React from "react";

export const ShimmerCard = () => {
  return (
    <div className="p-4">
      {/* Top filter bar skeleton */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 animate-pulse">
        <input
          type="text"
          className="h-10 w-full sm:w-64 bg-gray-200 rounded"
        />

        <select className="h-10 w-full sm:w-48 bg-gray-200 rounded">
          <option></option>
        </select>
      </div>

      {/* Cards skeleton container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
        {new Array(10).fill(null).map((_, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 space-y-4"
          >
            {/* Image Skeleton */}
            <div className="w-full h-40 bg-gray-200 rounded-lg"></div>

            {/* Title Skeleton */}
            <h3 className="h-4 w-1/2 bg-gray-200 rounded"></h3>

            {/* Description Skeleton */}
            <p className="h-3 w-3/4 bg-gray-200 rounded"></p>

            {/* Location Skeleton */}
            <p className="h-3 w-1/2 bg-gray-200 rounded"></p>
          </div>
        ))}
      </div>
    </div>
  );
};
