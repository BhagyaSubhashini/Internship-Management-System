import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import DashboardPage from "./components/DashboardPage";
import CompaniesPage from "./components/CompaniesPage";
import ReportsPage from "./components/ReportsPage";
import InternsPage from "./components/InternsPage";
import NonInternsPage from "./components/NonInternsPage";
import LoginPage from "./LoginPage";
import AdminLoginPage from "./AdminLoginPage";
import HomePage from "./HomePage";
import InternDashbord from "./InternDashbord";
import Profilepage from "./components/Profilepage";
import InternDetails from "./components/InternDetails";
import Announcements from "./components/Announcements";
import Community from "./components/Community";
import DownloadableResources from "./components/DownloadableResources";
import Dresources from "./components/Dresources";

// Layout component for authenticated users
const AuthenticatedLayout = ({ handleLogout, children }) => (
  <div className="flex h-screen">
    <Sidebar />
    <div className="flex-1 flex flex-col">
      <Navbar handleLogout={handleLogout} />
      <main className="flex-1 overflow-y-auto p-4">{children}</main>
    </div>
  </div>
);

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [userId, setUserId] = useState("");

  const handleLogin = (role, userId) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setUserId(userId);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    setIsAuthenticated(false);
    setUserRole("");
    setUserId("");
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/adminlogin" element={<AdminLoginPage onLogin={handleLogin} />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/community-forum" element={<Community />} />
        <Route path="/downloadableResources" element={<DownloadableResources />} />
        
        {/* Protected Routes */}
        <Route
          path="/interndashbord"
          element={isAuthenticated && userRole === "intern" ? <InternDashbord /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile/:userId"
          element={isAuthenticated ? <Profilepage /> : <Navigate to="/login" />}
        />
       <Route
          path="/intern-details/:userId"
          element={isAuthenticated ? <InternDetails /> : <Navigate to="/login" />}
        />
         <Route
          path="/intern-details/"
          element={isAuthenticated ? <InternDetails /> : <Navigate to="/login" />}
        />
        


        <Route
          path="*"
          element={
            isAuthenticated ? (
              <AuthenticatedLayout handleLogout={handleLogout}>
                <Routes>
                  <Route path="/dashboard" element={<DashboardPage />} />
                  <Route path="/interns" element={<InternsPage />} />
                  <Route path="/non_interns" element={<NonInternsPage />} />
                  <Route path="/companies" element={<CompaniesPage />} />
                  <Route path="/reports" element={<ReportsPage />} />
                  <Route path="/dresources" element={<Dresources />} />
                </Routes>
              </AuthenticatedLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
