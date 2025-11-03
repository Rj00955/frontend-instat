import React from "react";

export function Button({ children, onClick, className = "", type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition ${className}`}
    >
      {children}
    </button>
  );
}
