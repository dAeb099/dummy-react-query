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
      {token ? (
        <header className="bg-blue-300 px-5 py-2 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Dummy React Query</h2>
          <ul className="flex gap-5 items-center justify-between">
            <li>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li>
              <Link to="/dashboard/products">Products</Link>
            </li>
            <li>
              <Link to="/dashboard/users">Users</Link>
            </li>
          </ul>
        </header>
      ) : null}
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
