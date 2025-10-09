import React, { useState, useEffect } from "react";
import { useUserContext } from "./UserContext";
import { category } from "../src/Classes/Category";
import IncomeHandle from "./IncomeHandle";
import AddExpenseHandle from "./AddExpenseHandle";
import AddCategoryHandle from "./AddCategoryHandle";
import { Chart } from "chart.js";
import ExpenseChart from "./ExpenseChart";
import Report from "./Report";
import FilterExpense from "./FilterExpense";

const Dashboard = () => {
  const { user, setUser } = useUserContext();
  const [showIncomeForm, setShowIncomeForm] = useState(false);
  const [showAddExpenseForm, setShowAddExpenseForm] = useState(false);
  const [showAddCategoryForm, setShowAddCategoryForm] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [myCategories, setMyCategories] = useState(
    localStorage.getItem("categories")
      ? JSON.parse(localStorage.getItem("categories"))
      : category
  );
  const [showFilter, setShowFilter] = useState(false);
  const [displayedExpenses, setDisplayedExpenses] = useState([]);

  // Initialize displayedExpenses when user changes
  useEffect(() => {
    setDisplayedExpenses(user.expenses || []);
  }, [user]);

  const handleReportToggle = () => {
    setShowReport(true);
  };

  const handleFilter = (filteredExpenses) => {
    setDisplayedExpenses(filteredExpenses);
  };

  const handleRemoveFilter = () => {
    setDisplayedExpenses(user.expenses || []);
  };

  const handleCategoryAdd = () => setShowAddCategoryForm(true);
  const handleIncomeEdit = () => setShowIncomeForm(true);

  const handleExpenseDelete = (id) => {
    const expenseId = Number(id);
    const updatedUser = {
      ...user,
      expenses: user.expenses.filter((expense) => expense.id !== expenseId),
    };
    setUser(updatedUser);
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  const handleExpenseAdd = () => setShowAddExpenseForm(true);

  const handleNewExpense = (newExpense) => {
    const updatedUser = {
      ...user,
      expenses: [...user.expenses, newExpense],
    };
    setUser(updatedUser);
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.id === updatedUser.id ? updatedUser : u
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  };

  return (
    <div className="w-screen h-screen flex flex-col gap-2 bg-gradient-to-br from-blue-50 to-indigo-100 font-inter p-2 sm:p-4 relative overflow-hidden">
      {/* Top Section */}
      <div className="w-full h-auto md:h-[15%] border-b border-indigo-200 flex flex-col md:flex-row items-center justify-between bg-white shadow-lg p-3 sm:px-4 rounded-xl gap-3 md:gap-0">
        {/* Left section - User info */}
        <div className="w-full md:w-[35%] h-auto md:h-[90%] flex items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-50 to-indigo-100 px-4 py-2 shadow-sm border border-indigo-200">
          <img
            src="/UserIcon.png"
            alt="user"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-indigo-300 object-cover"
          />
          <h1 className="text-base sm:text-lg font-semibold text-indigo-900">
            {user.name}
          </h1>
        </div>

        {/* Middle section - Title */}
        <div className="flex flex-col items-center justify-center text-center">
          <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-wide">
            Expense Tracker
          </h1>
          <h4 className="text-xs sm:text-sm italic text-gray-500 mt-1">
            By: Abdullah Imran
          </h4>
        </div>

        {/* Right section - Income */}
        <div className="w-full md:w-[35%] h-auto md:h-[90%] flex items-center justify-center rounded-xl bg-gradient-to-r from-green-50 to-green-100 shadow-sm border border-green-200 p-2">
          <h1 className="text-center text-xl sm:text-2xl font-bold text-gray-800">
            ${" "}
            <span className="text-3xl sm:text-5xl text-green-600">
              {user.income}
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="w-full flex-1 flex flex-col md:flex-row gap-2 overflow-hidden">
        {/* Sidebar */}
        <div className="w-full md:w-[15%] h-auto md:h-full flex flex-row md:flex-col gap-2">
          <div className="flex-1 border-b md:border-b-0 border-indigo-200 bg-white shadow-md rounded-lg flex items-center justify-center">
            <button
              className="text-sm sm:text-base text-indigo-700 font-semibold hover:bg-indigo-100 transition-all duration-200 rounded-lg px-3 py-2"
              onClick={handleExpenseAdd}
            >
              Add Expense
            </button>
          </div>
          <div className="flex-1 border-b md:border-b-0 border-indigo-200 bg-white shadow-md rounded-lg flex items-center justify-center">
            <button
              className="text-sm sm:text-base text-indigo-700 font-semibold hover:bg-indigo-100 transition-all duration-200 rounded-lg px-3 py-2"
              onClick={handleCategoryAdd}
            >
              Add Category
            </button>
          </div>
          <div className="flex-1 border-b md:border-b-0 border-indigo-200 bg-white shadow-md rounded-lg flex items-center justify-center">
            <button
              className="text-sm sm:text-base text-indigo-700 font-semibold hover:bg-indigo-100 transition-all duration-200 rounded-lg px-3 py-2"
              onClick={handleIncomeEdit}
            >
              Edit Income
            </button>
          </div>
          <div className="flex-1 bg-white shadow-md rounded-lg flex items-center justify-center">
            <button
              onClick={handleReportToggle}
              className="text-sm sm:text-base text-indigo-700 font-semibold hover:bg-indigo-100 transition-all duration-200 rounded-lg px-3 py-2"
            >
              Show Report
            </button>
          </div>
        </div>

        {/* Expenses List */}
        <div className="w-full md:w-[25%] h-[calc(100vh-220px)] md:h-full bg-white shadow-md rounded-lg p-2 border border-indigo-200 overflow-y-auto">
          <div className="flex justify-end gap-2">
            <button
              onClick={() => setShowFilter(true)}
              disabled={user.expenses.length === 0}
              className={`text-black border border-black px-2 py-1 rounded-sm ${
                user.expenses.length === 0
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              Filter
            </button>
            <button
              onClick={handleRemoveFilter}
              disabled={
                displayedExpenses.length === (user.expenses?.length || 0)
              }
              className={`text-black border border-black px-2 py-1 rounded-sm ${
                displayedExpenses.length === (user.expenses?.length || 0)
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              Remove Filter
            </button>
          </div>
          {displayedExpenses.length > 0 ? (
            displayedExpenses.map((expense) => (
              <div
                key={expense.id}
                className="w-full border-b border-indigo-100 flex flex-col sm:flex-row sm:items-center justify-between px-2 py-2 hover:bg-indigo-50 transition-all"
              >
                <span className="text-gray-700 text-sm sm:text-base">
                  {expense.name} <br />
                  <span className="text-gray-500 text-xs sm:text-sm">
                    Category: {expense.category}
                  </span>
                  <br />
                  <span className="text-gray-500 text-xs sm:text-sm">
                    {expense.month} {expense.day}, {expense.year}
                  </span>
                </span>
                <div className="mt-2 sm:mt-0 flex items-center">
                  <button
                    onClick={() => handleExpenseDelete(expense.id)}
                    className="bg-red-500 hover:bg-red-600 mr-2 text-white px-2 sm:px-3 py-1 rounded-md text-xs sm:text-sm font-semibold transition-colors duration-200"
                  >
                    Delete
                  </button>
                  <span className="text-indigo-800 font-semibold text-sm sm:text-base">
                    ${expense.amount}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500 text-sm sm:text-base">
              No Expenses Found
            </p>
          )}
        </div>

        {/* Charts & Categories */}
        <div className="w-full md:w-[60%] h-auto md:h-full flex flex-col gap-2 overflow-hidden">
          {/* Expense Chart */}
          <div className="w-full h-[60%] bg-white shadow-md rounded-lg p-4 border border-indigo-200 flex flex-col">
            <div className="h-[20%]">
              <h2 className="text-base sm:text-lg font-semibold text-indigo-900">
                Expense Chart
              </h2>
            </div>
            <div className="h-[80%] w-full">
              <ExpenseChart expense={displayedExpenses} />
            </div>
          </div>

          {/* Categories */}
          <div className="w-full h-[40%] bg-white shadow-md rounded-lg p-4 border border-indigo-200 overflow-y-auto">
            <h2 className="text-base sm:text-lg font-semibold text-indigo-900 mb-2">
              Categories
            </h2>
            <ul className="list-disc list-inside text-gray-700 text-sm sm:text-base">
              {myCategories.map((cat, index) => (
                <li key={`${cat}-${index}`}>{cat}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showIncomeForm && (
        <IncomeHandle onClose={() => setShowIncomeForm(false)} />
      )}
      {showAddExpenseForm && (
        <AddExpenseHandle
          onClose={() => setShowAddExpenseForm(false)}
          categories={myCategories}
          onAddExpense={handleNewExpense}
        />
      )}
      {showAddCategoryForm && (
        <AddCategoryHandle
          onClose={() => setShowAddCategoryForm(false)}
          categories={myCategories}
          setCategories={setMyCategories}
        />
      )}

      {showReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Report user={user} onClose={() => setShowReport(false)} />
        </div>
      )}

      {showFilter && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <FilterExpense
            user={user}
            onFilter={handleFilter}
            categories={myCategories}
            onClose={() => setShowFilter(false)}
          />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
