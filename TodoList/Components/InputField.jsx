import React from "react";

export function InputField({
  Width,
  Placeholder,
  children,
  Name,
  handleClick,
  value,
  onChange,
}) {
  return (
    <>
      <input
        type="text"
        // Updated Tailwind classes for appearance and focus animation
        className="block w-full px-4 py-3 mt-2 mb-4 text-gray-800 bg-gray-50 border border-gray-300 rounded-lg shadow-sm
                   focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 focus:outline-none
                   transition duration-200 ease-in-out transform focus:scale-[1.01]"
        style={{ width: Width }} // Keep inline style for dynamic width if needed
        placeholder={Placeholder}
        name={Name}
        onClick={handleClick}
        value={value}
        onChange={onChange}
      />
      {children}
    </>
  );
}
