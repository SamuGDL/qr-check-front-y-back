import React from "react";

export default function Processing() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-full border-4 border-t-4 border-gray-400 border-t-blue-500 animate-spin"></div>
        <p className="text-gray-700 text-lg font-semibold">Procesando...</p>
      </div>
    </div>
  );
}
