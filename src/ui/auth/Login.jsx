import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import authUserFn from "../../api/authUserFn";
import { toast } from "react-toastify";

const Login = () => {
  const [formData, setFormData] = useState({
    username: "emilys",
    password: "emilyspass",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const { mutate: authUser } = useMutation({
    mutationKey: ["login"],
    mutationFn: authUserFn,
    onSuccess: (data) => {
      localStorage.setItem("dummy-token", data?.accessToken);
      window.location.reload();
    },
    onError: (error) => {
      console.log(error)
      toast.error(`an error occured while logging in: ${error}`);
    },
  });

  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center gap-2">
      <h1 className="text-3xl font-bold">Log in</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          authUser(formData);
        }}
        className="flex flex-col gap-2 items-center justify-between"
      >
        <input
          type="text"
          placeholder="Username..."
          name="username"
          value={formData?.username}
          onChange={handleChange}
          className="p-1 border rounded-sm"
        />
        <input
          type="password"
          placeholder="Password..."
          name="password"
          value={formData?.password}
          onChange={handleChange}
          className="p-1 border rounded-sm"
        />
        <div>
          <button className="px-5 py-2 border rounded-sm bg-blue-200">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Login;
