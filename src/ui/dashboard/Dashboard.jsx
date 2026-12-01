import React from "react";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div>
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
      <Outlet />
    </div>
  );
};

export default Dashboard;
