import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Leaderboard from "./components/Leaderboard";

export default function App() {
  const [page, setPage] = useState("login");
  const [userName, setUserName] = useState("");

  const handleLogin = username => {
    setUserName(username);
    setPage("dashboard");
  };

  const handleSignup = username => {
    setUserName(username);
    setPage("dashboard");
  };

  return (
    <>
      <nav className="navbar">
        <button
          className={page === "login" ? "active" : ""}
          onClick={() => setPage("login")}
        >
          Login
        </button>
        <button
          className={page === "signup" ? "active" : ""}
          onClick={() => setPage("signup")}
        >
          Sign Up
        </button>
        {userName && (
          <>
            <button
              className={page === "dashboard" ? "active" : ""}
              onClick={() => setPage("dashboard")}
            >
              Dashboard
            </button>
            <button
              className={page === "leaderboard" ? "active" : ""}
              onClick={() => setPage("leaderboard")}
            >
              Leaderboard
            </button>
          </>
        )}
      </nav>

      {page === "login" && <Login onLogin={handleLogin} />}
      {page === "signup" && <Signup onSignup={handleSignup} />}
      {page === "dashboard" && <Dashboard />}
      {page === "leaderboard" && <Leaderboard />}
    </>
  );
}
