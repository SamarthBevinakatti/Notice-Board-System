import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-hot-toast";

const SignUp = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "Admin",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/register",
        form,
        { withCredentials: true }
      );
      console.log(res.data)
      if (res.data.success) {
        toast.success("Account created successfully 🎉");
        navigate("/login");
      } else {
        toast.error(res.data.message || "Registration failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[700px] h-[700px] bg-yellow-400/10 blur-[200px] rounded-full" />

      <div className="relative z-10 w-full max-w-4xl grid md:grid-cols-2
                      border border-white/10 rounded-2xl overflow-hidden shadow-2xl">

        <div className="hidden md:flex flex-col justify-center px-12 bg-[#0a0a0a]">
          <h1 className="text-4xl font-extrabold text-white mb-6 leading-snug">
            Secure<br />
            Registration
          </h1>
          <p className="text-white/60 text-sm leading-relaxed">
            Create an account to manage roles, access protected features,
            and experience a modern MERN-based system.
          </p>

          <div className="mt-10 space-y-3 text-sm text-white/50">
            <p>✔ Role-based access</p>
            <p>✔ Secure authentication</p>
            <p>✔ Clean & modern UI</p>
          </div>
        </div>

        <div className="p-10 md:p-12 bg-[#050505]">
          <h2 className="text-3xl font-bold text-white mb-2">
            Create Account
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Register to continue
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 rounded-lg bg-black text-white
                         border border-white/20 focus:outline-none
                         focus:border-yellow-400 placeholder-white/40"
            />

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

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full px-5 py-3 rounded-lg bg-black text-white
                         border border-white/20 focus:outline-none
                         focus:border-yellow-400"
            >
              <option className="text-black" value="Admin">Admin</option>
              <option className="text-black" value="Student">Student</option>
            </select>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-yellow-400 text-black
                         font-bold tracking-wide hover:bg-yellow-300
                         transition"
            >
              Register
            </button>
          </form>

          <p className="text-center text-white/50 mt-6 text-sm">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-yellow-400 cursor-pointer hover:underline"
            >
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
