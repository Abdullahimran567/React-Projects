import React from "react";

const AddCategoryHandle = ({ categories, setCategories, onClose }) => {
  const [newCategory, setNewCategory] = React.useState("");

  const handleAddCategory = () => {
    if (newCategory.trim().length === 0) {
      alert("Please enter a valid category");
      return;
    }

    if (categories.includes(newCategory.trim())) {
      alert("This category already exists");
      return;
    }

    const updatedCategories = [...categories, newCategory.trim()];
    setCategories(updatedCategories);
    localStorage.setItem("categories", JSON.stringify(updatedCategories));
    setNewCategory("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-indigo-200 w-96">
        <h2 className="text-lg font-semibold mb-4 text-indigo-900 text-center">
          Add Category
        </h2>

        <label
          htmlFor="newCategory"
          className="block mb-2 text-gray-700 font-medium"
        >
          Enter Category:
        </label>
        <input
          id="newCategory"
          type="text"
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 mb-4 w-full focus:outline-none focus:ring-2 focus:ring-indigo-400"
          placeholder="e.g. Groceries"
          onKeyDown={(e) => e.key === "Enter" && handleAddCategory()}
        />

        <div className="flex gap-3 justify-center">
          <button
            onClick={handleAddCategory}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors duration-200"
          >
            Add Category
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

export default AddCategoryHandle;
