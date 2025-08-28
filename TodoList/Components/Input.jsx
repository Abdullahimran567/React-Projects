import { useState } from "react";
import { InputField } from "./InputField";
import { Task } from "./Task";
import TaskContext from "./TaskContext";
import { DisplayTask } from "./Display";

export function InputForm() {
  const [task, setTask] = useState({ title: "", description: "" });
  const [Total, SetTotal] = useState([]); // State to hold the list of tasks

  function handleChange(e) {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newTask = new Task(task.title, task.description);
    SetTotal((prev) => [...prev, newTask]); // Update the Total state
    setTask({ title: "", description: "" }); // Clear the form input
  }

  return (
    <TaskContext.Provider value={{ Total, SetTotal }}>
      {/* Main container with subtle background animation */}
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-6 flex flex-col justify-center sm:py-12">
        <div className="relative py-3 sm:max-w-xl sm:mx-auto">
          {/* Animated background blob */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl animate-pulse-slow-reverse opacity-75"></div>

          <div className="relative px-4 py-10 bg-white shadow-lg sm:rounded-3xl sm:p-20">
            <div className="max-w-md mx-auto">
              <h1 className="text-4xl font-extrabold text-center text-gray-900 mb-8 animate-fade-in-down">
                My Awesome Task List
              </h1>
              <form onSubmit={handleSubmit} className="mb-8">
                <InputField
                  Width="100%"
                  Placeholder="Enter Task Title"
                  Name="title"
                  value={task.title}
                  onChange={handleChange}
                />
                <InputField
                  Width="100%"
                  Placeholder="Enter Task Description"
                  Name="description"
                  value={task.description}
                  onChange={handleChange}
                />
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-indigo-700 hover:from-purple-700 hover:to-indigo-800 text-white font-bold py-3 px-4 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition duration-300 ease-in-out transform hover:-translate-y-1 hover:scale-105"
                >
                  Add Task
                </button>
              </form>
              <DisplayTask /> {/* Display tasks here */}
            </div>
          </div>
        </div>
      </div>
    </TaskContext.Provider>
  );
}
