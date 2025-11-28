import React from "react";

const SectionLoader = () => {
  return (
    <div className="flex items-center justify-center h-full py-10">
      <p className="text-lg font-semibold text-gray-700">
        Loading
        <span
          className="inline-block w-2 h-2 bg-gray-700 rounded-full animate-bounce mx-1"
          style={{ animationDelay: "0s" }}
        ></span>
        <span
          className="inline-block w-2 h-2 bg-gray-700 rounded-full animate-bounce mx-1"
          style={{ animationDelay: "0.2s" }}
        ></span>
        <span
          className="inline-block w-2 h-2 bg-gray-700 rounded-full animate-bounce mx-1"
          style={{ animationDelay: "0.4s" }}
        ></span>
      </p>
    </div>
  );
};

export default SectionLoader;
