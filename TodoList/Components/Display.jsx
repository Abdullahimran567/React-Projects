import React, { useContext, useState } from "react";
import TaskContext from "./TaskContext";

export function DisplayTask() {
  const { Total, SetTotal } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null); // Track the task being edited
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");

  // Open edit modal and initialize form fields
  const handleEditStart = (task) => {
    setEditingTask(task.id);
    setNewTitle(task.title);
    setNewDescription(task.description);
  };

  // Handle edit form submission
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDescription.trim()) {
      alert("Title and description cannot be empty!");
      return;
    }

    SetTotal((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editingTask
          ? { ...task, title: newTitle, description: newDescription }
          : task
      )
    );
    setEditingTask(null); // Close modal
    setNewTitle("");
    setNewDescription("");
  };

  // Cancel editing
  const handleEditCancel = () => {
    setEditingTask(null);
    setNewTitle("");
    setNewDescription("");
  };

  const handleDelete = (idToDelete) => {
    SetTotal((prevTasks) =>
      prevTasks.filter((taskItem) => taskItem.id !== idToDelete)
    );
  };

  if (Total.length === 0) {
    return (
      <div className="w-full max-w-md mt-8 p-4 bg-white rounded-lg text-center text-gray-500 shadow-inner animate-fade-in">
        <p className="italic text-lg">No tasks added yet. Get started!</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mt-8">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800 animate-fade-in">
        Your Tasks
      </h2>
      <ul className="space-y-4">
        {Total.map((element) => (
          <li
            key={element.id}
            className="bg-white p-5 rounded-lg shadow-md flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transform transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-lg animate-fade-in-up"
          >
            <div className="flex-grow">
              <h3 className="text-xl font-semibold text-gray-900 mb-1">
                {element.title}
              </h3>
              <p className="text-gray-700 text-base mb-2">
                {element.description}
              </p>
              <small className="text-gray-500 text-xs">
                Task ID: {element.id}
              </small>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => handleDelete(element.id)}
                className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              >
                Delete
              </button>
              <button
                onClick={() => handleEditStart(element)}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:-translate-y-0.5 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
              >
                Edit Task
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Edit Modal */}
      {editingTask && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 animate-fade-in">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md transform transition-all duration-300 ease-in-out scale-100">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">
              Edit Task
            </h3>
            <form onSubmit={handleEditSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="title"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Task Title
                </label>
                <input
                  id="title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="description"
                  className="block text-gray-700 font-medium mb-1"
                >
                  Task Description
                </label>
                <textarea
                  id="description"
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="4"
                  required
                />
              </div>
              <div className="flex gap-2 justify-end">
                <button
                  type="button"
                  onClick={handleEditCancel}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
