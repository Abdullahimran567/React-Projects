import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ expense }) => {
  const expenses = expense || [];

  // Group expenses by category for better visualization
  const categoryTotals = expenses.reduce((acc, expense) => {
    if (!expense.category) return acc;
    if (!acc[expense.category]) {
      acc[expense.category] = 0;
    }
    acc[expense.category] += expense.amount || 0;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        label: "Expenses by Category",
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#FF6384",
          "#36A2EB",
          "#FFCE56",
          "#4BC0C0",
          "#9966FF",
          "#FF9F40",
          "#8AC24A",
          "#FF5722",
          "#607D8B",
          "#9C27B0",
        ],
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "right",
        labels: {
          boxWidth: 12,
          padding: 20,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.label}: $${context.raw.toFixed(2)}`;
          },
        },
      },
    },
    cutout: "65%",
    borderRadius: 4,
  };

  return (
    <div className="h-[200px] w-full flex items-center justify-center">
      {expenses.length > 0 ? (
        <div className="h-full w-full p-4">
          <Doughnut data={data} options={options} className="h-full w-full" />
        </div>
      ) : (
        <p className="text-gray-500">No expenses to display</p>
      )}
    </div>
  );
};

export default ExpenseChart;
