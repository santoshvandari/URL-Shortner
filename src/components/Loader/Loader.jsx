import React from "react";

function Loader({message = "Loading...", size = "medium", className = ""}) {
  const sizeClasses = {
    small: "h-6 w-6",
    medium: "h-12 w-12",
    large: "h-16 w-16",
  };

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div
        className={`inline-block animate-spin rounded-full border-4 border-blue-600 border-t-transparent ${sizeClasses[size]} mb-4`}
      ></div>
      {message && (
        <p className="text-gray-600 dark:text-gray-400 text-center">
          {message}
        </p>
      )}
    </div>
  );
}

export default Loader;
