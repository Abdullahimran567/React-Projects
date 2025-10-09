import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "./UserContext.jsx";
import Dashboard from "../Components/Dashboard.jsx";
import { Routes, Route } from "react-router-dom";
const LoginUser = () => {
  const { setUser } = useUserContext();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState(false);

  const handleLogin = () => {
    const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (name.length === 0 || password.length === 0) {
      setLoginError(true);
      return;
    }

    const foundUser = existingUsers.find(
      (u) => u.name === name && u.password === password
    );

    if (foundUser) {
      setUser(foundUser);
      navigate("/dashboard");
    } else {
      setLoginError(true);
    }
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
        onClick={handleLogin}
        className="w-72 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md"
      >
        Login
      </button>
      {loginError && <p className="text-red-500">Invalid credentials</p>}
    </div>
  );
};

export default LoginUser;
