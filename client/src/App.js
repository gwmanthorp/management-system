import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import LoginPage from "./pages/login-page";
import CreateNewAccountPage from "./pages/create-new-account-page";
import TasksPage from "./pages/tasks-page";
import InfoPage from "./pages/info-page";
import DashboardPage from "./pages/dashboard-page";

import { UserProvider, useUser } from "./context/UserContext";
import PrivateRoute from "./components/private-route";

import "bootstrap/dist/css/bootstrap.min.css";

const AppContent = () => {
  const { isLoggedIn } = useUser(); // Retrieve isLoggedIn from context

  return (
    <Router>
      {isLoggedIn && <Navbar />} {/* Navbar only renders if logged in */}
      <Routes>
        <Route
          path="/login"
          element={<PrivateRoute element={<LoginPage />} isPublic={true} />}
        />
        <Route
          path="/create-new-account"
          element={
            <PrivateRoute element={<CreateNewAccountPage />} isPublic={true} />
          }
        />
        <Route
          path="/tasks"
          element={<PrivateRoute element={<TasksPage />} />}
        />
        <Route path="/info" element={<PrivateRoute element={<InfoPage />} />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute element={<DashboardPage />} minimumLevel="m" />
          }
        />
        {/* Redirect other pages to login/home */}
        <Route path="*" element={<PrivateRoute isInvalidUrl={true} />} />
      </Routes>
    </Router>
  );
};

const App = () => (
  <UserProvider>
    <AppContent />
  </UserProvider>
);

export default App;
