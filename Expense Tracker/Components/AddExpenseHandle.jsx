import React, { useState, useEffect } from "react";
import { Expense } from "../src/Classes/Expense";
import { useUserContext } from "./UserContext";

const AddExpense = ({ onClose }) => {
  const { user, setUser } = useUserContext();
  const [categories, setCategories] = useState(() => {
    // Initialize with default categories or from localStorage
    const storedCategories = JSON.parse(localStorage.getItem("categories"));
    return (
      storedCategories || ["Food", "Transport", "Shopping", "Bills", "Other"]
    );
  });

  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [expenseMonth, setExpenseMonth] = useState("");
  const [expenseDay, setExpenseDay] = useState("");

  const months = [
    { name: "January", value: 1 },
    { name: "February", value: 2 },
    { name: "March", value: 3 },
    { name: "April", value: 4 },
    { name: "May", value: 5 },
    { name: "June", value: 6 },
    { name: "July", value: 7 },
    { name: "August", value: 8 },
    { name: "September", value: 9 },
    { name: "October", value: 10 },
    { name: "November", value: 11 },
    { name: "December", value: 12 },
  ];

  // Listen for changes in localStorage
  useEffect(() => {
    const handleStorageChange = () => {
      const storedCategories = JSON.parse(localStorage.getItem("categories"));
      if (storedCategories) {
        setCategories(storedCategories);
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleAddExpense = (e) => {
    e.preventDefault();

    if (!expenseName) {
      alert("Please enter a valid expense name.");
      return;
    }
    if (expenseAmount <= 0) {
      alert("Please enter a valid expense amount greater than 0.");
      return;
    }
    if (!selectedCategory) {
      alert("Please select a category for the expense.");
      return;
    }
    if (!expenseMonth) {
      alert("Please select a month.");
      return;
    }
    if (!expenseDay || expenseDay < 1 || expenseDay > 31) {
      alert("Please enter a valid day (1–31).");
      return;
    }

    const selectedMonthObj = months.find(
      (m) => m.value === Number(expenseMonth)
    );

    if (!selectedMonthObj) {
      alert("Invalid month selected.");
      return;
    }

    const newExpense = new Expense(
      expenseName,
      expenseAmount,
      selectedCategory,
      selectedMonthObj.name,
      Number(expenseDay)
    );

    const updatedUser = {
      ...user,
      expenses: [...user.expenses, newExpense],
    };

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = existingUsers.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setUser(updatedUser);

    setExpenseName("");
    setExpenseAmount(0);
    setSelectedCategory("");
    setExpenseMonth("");
    setExpenseDay("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Add New Expense</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleAddExpense}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Expense Name</label>
            <input
              type="text"
              placeholder="Enter expense name"
              value={expenseName}
              onChange={(e) => setExpenseName(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Amount</label>
            <input
              type="number"
              placeholder="0.00"
              value={expenseAmount}
              onChange={(e) => setExpenseAmount(Number(e.target.value))}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-gray-700 mb-2">Month</label>
              <select
                value={expenseMonth}
                onChange={(e) => setExpenseMonth(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select month</option>
                {months.map((month) => (
                  <option key={month.value} value={month.value}>
                    {month.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-gray-700 mb-2">Day</label>
              <input
                type="number"
                placeholder="Day"
                value={expenseDay}
                onChange={(e) => setExpenseDay(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                min="1"
                max="31"
                required
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Add Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpense;
