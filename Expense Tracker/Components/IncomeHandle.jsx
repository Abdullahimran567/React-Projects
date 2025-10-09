import React, { useState, useContext } from "react";
import { UserContext } from "./UserContext";

const IncomeHandle = ({ onClose }) => {
  const { user, setUser } = useContext(UserContext);
  const [inputIncome, setInputIncome] = useState(user.income);

  const handleIncomeChange = () => {
    const updatedUser = { ...user, income: Number(inputIncome) };

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = existingUsers.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.setItem("user", JSON.stringify(updatedUser));

    setUser(updatedUser);
    setInputIncome(0);
    onClose();
  };

  return (
    // Background overlay
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      {/* Modal content */}
      <div className="bg-white p-6 rounded-xl shadow-lg border border-indigo-200 w-80">
        <h2 className="text-lg font-semibold mb-4 text-indigo-900 text-center">
          Set Income
        </h2>
        <input
          type="number"
          min={0}
          max={1000000}
          value={inputIncome}
          onChange={(e) => {
            let value = Number(e.target.value); // Get the numeric value
            if (value > 1000000) {
              value = 1000000; // Clamp to max
            } else if (value < 0) {
              value = 0; // Clamp to min
            }
            setInputIncome(value);
          }}
          className="border border-indigo-300 rounded px-3 py-2 mb-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <div className="flex gap-3 justify-center">
          <button
            onClick={handleIncomeChange}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors duration-200"
          >
            Confirm
          </button>
          <button
            onClick={onClose}
            className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded transition-colors duration-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncomeHandle;
