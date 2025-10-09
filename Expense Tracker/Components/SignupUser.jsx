import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import User from "../src/Classes/User";

const SignupUser = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [signupError, setSignupError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSignup = () => {
    if (!name) {
      setErrorMessage("Name is required");
      setIsSuccess(false);
      setSignupError(true);
      return;
    }
    if (!password) {
      setErrorMessage("Password is required");
      setIsSuccess(false);
      setSignupError(true);
      return;
    }

    if (name.length < 3) {
      setErrorMessage("Name must be at least 3 characters long");
      setIsSuccess(false);
      setSignupError(true);
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long");
      setIsSuccess(false);
      setSignupError(true);
      return;
    }
    const newUser = new User(name, password);

    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    existingUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(existingUsers));
    setErrorMessage(false);
    setIsSuccess(true);
    setSuccessMessage("User registered successfully!");
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <label htmlFor="name" className="text-gray-700 font-medium">
        Name
      </label>
      <input
        type="text"
        id="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-72 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <label htmlFor="password" className="text-gray-700 font-medium">
        Password
      </label>
      <input
        type="password"
        id="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-72 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
      />

      <button
        onClick={handleSignup}
        className="w-72 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
      >
        Sign Up
      </button>

      {signupError && <p className="text-red-500">{errorMessage}</p>}
      {isSuccess && <p className="text-green-500">{successMessage}</p>}
    </div>
  );
};

export default SignupUser;
