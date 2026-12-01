import React, { useEffect } from "react";
import { Link, Outlet, Route, Routes, useNavigate } from "react-router-dom";
import Login from "../ui/auth/Login";
import Dashboard from "../ui/dashboard/Dashboard";
import Products from "../ui/dashboard/Products";
import Users from "../ui/dashboard/Users";

const Layout = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("dummy-token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
    } else {
      navigate("/dashboard");
    }
  }, []);

  return (
    <div>
      
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="products" element={<Products />} />
          <Route path="users" element={<Users />} />
        </Route>
      </Routes>
    </div>
  );
};

export default Layout;
