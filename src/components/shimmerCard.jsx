export const ShimmerCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 w-72 h-80 mx-auto animate-pulse transition-colors duration-300"
        >
          <div className="bg-gray-200 dark:bg-gray-600 w-24 h-24 rounded-full mx-auto mb-4"></div>
          <div className="bg-gray-200 dark:bg-gray-600 h-6 w-3/4 mx-auto mb-2 rounded"></div>
          <div className="bg-gray-200 dark:bg-gray-600 h-4 w-1/2 mx-auto mb-2 rounded"></div>
          <div className="bg-gray-200 dark:bg-gray-600 h-4 w-2/3 mx-auto rounded"></div>
        </div>
      ))}
    </div>
  );
};