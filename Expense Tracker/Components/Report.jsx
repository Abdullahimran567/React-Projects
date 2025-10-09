import React from "react";

const Report = ({ user, onClose }) => {
  // Calculate total expenses
  const totalExpenses = user.expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  const balance = (user.income || 0) - totalExpenses;

  return (
    <div className="w-full max-w-md mx-4 bg-white shadow-lg rounded-xl p-6 border border-indigo-200 flex flex-col gap-4 relative">
      <h2 className="text-2xl font-bold text-indigo-900 mb-4 text-center">
        Financial Report
      </h2>

      {/* Income */}
      <div className="flex items-center justify-between bg-green-50 p-3 rounded-lg border border-green-200 shadow-sm">
        <span className="text-gray-700 font-semibold">Income:</span>
        <span className="text-green-600 font-bold text-lg">
          ${user?.income || 0}
        </span>
      </div>

      {/* Total Expenses */}
      <div className="flex items-center justify-between bg-red-50 p-3 rounded-lg border border-red-200 shadow-sm">
        <span className="text-gray-700 font-semibold">Total Expenses:</span>
        <span className="text-red-600 font-bold text-lg">
          ${totalExpenses || 0}
        </span>
      </div>

      {/* Balance */}
      <div className="flex items-center justify-between bg-blue-50 p-3 rounded-lg border border-blue-200 shadow-sm">
        <span className="text-gray-700 font-semibold">Remaining Balance:</span>
        <span
          className={`font-bold text-lg ${
            balance >= 0 ? "text-green-600" : "text-red-600"
          }`}
        >
          ${balance}
        </span>
      </div>

      {/* Close Button */}
      <div className="flex justify-end mt-4">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default Report;
