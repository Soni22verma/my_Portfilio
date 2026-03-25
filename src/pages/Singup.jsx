import React, { useEffect, useState } from "react";
import api from "../services/endpoints";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const Registration = () => {
  const navigate = useNavigate();

  const [data, setdata] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    dob: "",
  });

  useEffect(() => {
    console.log(data);
  }, [data]);

  const pattern = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;

  const handleInputChange = (e) => {
    setdata({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!pattern.test(data.name)) {
      toast.error("Please enter a valid name");
      return;
    }

    try {
      const res = await axios.post(api.user.register, data);
      toast.success(res.data.message);
      navigate("/login");
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-200">
      
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[350px]">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Account
        </h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleInputChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleInputChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleInputChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleInputChange}
          />

          <input
            type="date"
            name="dob"
            className="border p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleInputChange}
          />

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition"
          >
            Register
          </button>

        </form>

       
        <p className="text-sm text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
};

export default Registration;