import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import { UserProvider } from "../Components/UserContext.jsx";

import LoginUser from "../Components/LoginUser.jsx";
import SignupUser from "../Components/SignupUser.jsx";
import Dashboard from "../Components/Dashboard.jsx";

function App() {
  const navigate = useNavigate();
  const [login, setLogin] = useState(true);
  const [user, setUser] = useState(null);
  const [buttonLabel, setButtonLabel] = useState(
    "Don't have an account? Sign up"
  );

  const handleButtonClick = () => {
    if (login) {
      setLogin(false);
      setButtonLabel("Already have an account? Log In");
      navigate("/signup");
    } else {
      setLogin(true);
      setButtonLabel("Don't have an account? Sign up");
      navigate("/");
    }
  };

  const AuthLayout = ({ children }) => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 sm:p-6 lg:p-8 font-inter">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center items-center">
          {children}
          <div className="mt-8 text-center w-full px-4">
            <button
              onClick={handleButtonClick}
              className="w-full px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg"
            >
              {buttonLabel}
            </button>
          </div>
        </div>
        <div className="hidden md:flex md:w-1/2 bg-indigo-500 items-center justify-center p-8 rounded-r-3xl">
          <img
            src="https://placehold.co/600x400/818CF8/FFFFFF?text=Track+Your+Expenses"
            alt="Expense Tracker Illustration"
            className="max-w-full h-auto rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );

  return (
    <UserProvider value={{ user, setUser }}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/"
          element={
            <AuthLayout>
              <LoginUser setUser={setUser} />
            </AuthLayout>
          }
        />
        <Route
          path="/signup"
          element={
            <AuthLayout>
              <SignupUser />
            </AuthLayout>
          }
        />
      </Routes>
    </UserProvider>
  );
}

export default App;
