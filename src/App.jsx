import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import CountPage from "./pages/CountPage";
import AdminPage from "./pages/AdminPage";

// 🔐 Check admin session
const isAdminLoggedIn = () => {
  return sessionStorage.getItem("adminLoggedIn") === "true";
};

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌐 Public User Page */}
        <Route path="/" element={<CountPage />} />

        {/* 🔐 Admin Login + Panel */}
        <Route
          path="/admin"
          element={
            isAdminLoggedIn() ? <AdminPage /> : <Navigate to="/admin-login" />
          }
        />

        {/* 🔑 Login Page */}
        <Route path="/admin-login" element={<AdminPage />} />

        {/* 🚫 Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;
