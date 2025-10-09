import React, { useState } from "react";

const FilterExpense = ({ user, onFilter, onClose, categories }) => {
  // Added categories prop
  const [filters, setFilters] = useState({
    name: "",
    month: "",
    day: "",
    category: "", // Added category filter
  });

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFilter = () => {
    if (!user?.expenses) {
      console.error("No expenses data available");
      return;
    }

    const filteredExpenses = user.expenses.filter((expense) => {
      // Filter by name (case insensitive partial match)
      const nameMatch =
        filters.name === "" ||
        (expense.name &&
          expense.name.toLowerCase().includes(filters.name.toLowerCase()));

      // Filter by month (convert both to string for comparison)
      const monthMatch =
        filters.month === "" ||
        (expense.month &&
          expense.month.toLowerCase() ===
            months
              .find((m) => m.value === Number(filters.month))
              ?.name.toLowerCase());

      // Filter by day
      const dayMatch =
        filters.day === "" ||
        (expense.day && expense.day === Number(filters.day));

      // Filter by category
      const categoryMatch =
        filters.category === "" ||
        (expense.category &&
          expense.category.toLowerCase() === filters.category.toLowerCase());

      return nameMatch && monthMatch && dayMatch && categoryMatch;
    });

    onFilter(filteredExpenses);
    onClose(); // Close the modal after applying filters
  };

  const handleReset = () => {
    setFilters({
      name: "",
      month: "",
      day: "",
      category: "", // Reset category filter too
    });
    onFilter(user.expenses);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md relative">
      {/* Close button at top-right */}
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-xl"
      >
        &times;
      </button>
      <h2 className="text-lg font-semibold mb-4">Filter Expenses</h2>
      <div className="grid grid-cols-1 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Expense Name:
          </label>
          <input
            type="text"
            name="name"
            value={filters.name}
            onChange={handleInputChange}
            placeholder="Filter by name"
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category:
          </label>
          <select
            name="category"
            value={filters.category}
            onChange={handleInputChange}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Month:
          </label>
          <select
            name="month"
            value={filters.month}
            onChange={handleInputChange}
            className="w-full p-2 border border-gray-300 rounded"
          >
            <option value="">All Months</option>
            {months.map((month) => (
              <option key={month.value} value={month.value}>
                {month.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Day:
          </label>
          <input
            type="number"
            name="day"
            value={filters.day}
            onChange={handleInputChange}
            placeholder="Filter by day (1-31)"
            min="1"
            max="31"
            className="w-full p-2 border border-gray-300 rounded"
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300"
          >
            Reset
          </button>
          <button
            onClick={handleFilter}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterExpense;
