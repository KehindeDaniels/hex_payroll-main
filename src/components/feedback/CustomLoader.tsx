import React from "react";

const CustomLoader: React.FC = () => {
  return (
    <div className="flex flex-col gap-2 items-center justify-center h-full py-10">
      <div className="w-12 h-12 border-4 border-t-4 border-primary-50 border-t-primary-500 rounded-full animate-spin"></div>
      <p className="text-2xl font-semibold text-gray-700">
      Loading</p>
    </div>
  );
};

export default CustomLoader;
