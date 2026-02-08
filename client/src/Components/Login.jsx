import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/login",
        form,
        { withCredentials: true }
      );
      console.log(res.data)
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[700px] h-[700px] bg-yellow-400/10 blur-[200px] rounded-full" />

      <div className="relative z-10 w-full max-w-4xl grid md:grid-cols-2
                      border border-white/10 rounded-2xl overflow-hidden shadow-2xl">

        <div className="hidden md:flex flex-col justify-center px-12 bg-[#0a0a0a]">
          <h1 className="text-4xl font-extrabold text-white mb-6 leading-snug">
            Welcome<br />
            Back
          </h1>
          <p className="text-white/60 text-sm leading-relaxed">
            Login to access notices and continue using the secure MERN system.
          </p>

          <div className="mt-10 space-y-3 text-sm text-white/50">
            <p>✔ Secure login</p>
            <p>✔ Real-time notices</p>
            <p>✔ Fast & reliable access</p>
          </div>
        </div>

        <div className="p-10 md:p-12 bg-[#050505]">
          <h2 className="text-3xl font-bold text-white mb-2">
            Login
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Enter your credentials to continue
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="email"
              name="email"
              placeholder="Email address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 rounded-lg bg-black text-white
                         border border-white/20 focus:outline-none
                         focus:border-yellow-400 placeholder-white/40"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 rounded-lg bg-black text-white
                         border border-white/20 focus:outline-none
                         focus:border-yellow-400 placeholder-white/40"
            />

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-yellow-400 text-black
                         font-bold tracking-wide hover:bg-yellow-300
                         transition"
            >
              Login
            </button>
          </form>

          <p className="text-center text-white/50 mt-6 text-sm">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-yellow-400 cursor-pointer hover:underline"
            >
              Register
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
