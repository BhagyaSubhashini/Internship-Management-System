import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LoginPage = ({ onLogin }) => {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("intern");
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Regex for validation
  const userIdRegex = /^202[2-9]T\d{5}$/;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Validate userId format
    if (isRegistering && !userIdRegex.test(userId)) {
      setError("User ID must be in the format 2022T1234.");
      return;
    }

    const endpoint = isRegistering ? "/register" : "/login";
    try {
      const response = await axios.post(`http://localhost:5001${endpoint}`, { userId, password, role });

      if (!isRegistering) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("userId", response.data.userId); // Store userId in localStorage
        onLogin(); // Notify App.js that the user is authenticated

        // Redirect based on role
        if (response.data.role === "non-intern") {
          navigate("/intern-details");
        } else if (response.data.role === "intern") {
          navigate(`/profile/${response.data.userId}`); // Redirect to intern's profile page
        } else {
          navigate("/intern-details");
        }
      } else {
        setIsRegistering(false);
        setError("Registration successful. Please login.");
      }
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-96 border border-gray-900">

        <h2 className="text-2xl mb-6">{isRegistering ? "Register" : "Login"}</h2>
        {error && <p className="text-red-500">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium">User ID</label>
            <input
              type="text"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              className="w-full mt-1 p-2 border rounded"
              required
            />
            {isRegistering && (
              <p className="text-sm text-gray-500 mt-1">
                User ID must be in the format 2022T01234.
              </p>
            )}
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-1 p-2 border rounded"
              required
            />
          </div>
          {isRegistering && (
            <div className="mb-4">
              <label className="block text-sm font-medium">Role</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full mt-1 p-2 border rounded"
                required
              >
                <option value="intern">Intern</option>
                <option value="non-intern">Non-Intern</option>
              </select>
            </div>
          )}
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            {isRegistering ? "Register" : "Login"}
          </button>
        </form>
        <p className="mt-4 text-sm text-center">
          {isRegistering ? (
            <>
              Already have an account?{" "}
              <button className="text-blue-600 hover:underline" onClick={() => setIsRegistering(false)}>
                Login here
              </button>
            </>
          ) : (
            <>
              Don't have an account?{" "}
              <button className="text-blue-600 hover:underline" onClick={() => setIsRegistering(true)}>
                Register here
              </button>
            </>
          )}
        </p>
        <p className="mt-4 text-sm text-center">
          Are you an admin?{" "}
          <button className="text-blue-600 hover:underline" onClick={() => navigate("/adminlogin")}>
            Login as Admin
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;