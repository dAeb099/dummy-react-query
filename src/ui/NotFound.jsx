import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const token = localStorage.getItem("dummy-token")
  const navigate = useNavigate()
  return (
    <div>
      <h1 className="text-2xl">No pages match you current location. maybe try to go back?</h1>
      <button className="border px-5 py-1" onClick={() => {
        if (token) {
          navigate("/dahboard")
        } else {
          navigate("/login")
        }
      }}>Go back</button>
    </div>
  );
};

export default NotFound;
