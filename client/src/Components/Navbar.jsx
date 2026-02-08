import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative flex flex-col text-white bg-black overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/40 via-black to-black"></div>

      <nav className="relative z-20 flex justify-between items-center px-12 py-5 border-b border-white/10">
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-bold tracking-wide cursor-pointer text-yellow-400"
        >
          CampusNotice+
        </h1>

        <div className="flex gap-6">
          <button
            onClick={() => navigate("/login")}
            className="text-white/70 hover:text-white transition"
          >
             Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="px-6 py-2 rounded-md bg-yellow-400 text-black font-semibold
                       hover:bg-yellow-300 transition"
          >
             Sign Up
          </button>
        </div>
      </nav>

      <section className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Your College,
          <br />
          <span className="text-yellow-400">Your Notices</span>
        </h2>

        <p className="max-w-2xl text-lg md:text-xl text-white/60 mb-10">
          A modern MERN-based College Notice Board System to publish,
          manage, and view notices instantly.
        </p>

        <button
          onClick={() => navigate("/manage")}
          className="px-14 py-4 rounded-md bg-yellow-400 text-black font-bold
                     hover:bg-yellow-300 transition shadow-xl"
        >
          View Notices
        </button>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 max-w-5xl w-full">
          <div className="border border-yellow-400/40 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">
              Instant Updates
            </h3>
            <p className="text-white/60 text-sm">
              Notices are updated in real-time for students.
            </p>
          </div>

          <div className="border border-yellow-400/40 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">
              Department-wise Notices
            </h3>
            <p className="text-white/60 text-sm">
              Filter notices by department easily.
            </p>
          </div>

          <div className="border border-yellow-400/40 rounded-lg p-6 text-center">
            <h3 className="text-lg font-semibold text-yellow-400 mb-2">
              Important Alerts
            </h3>
            <p className="text-white/60 text-sm">
              Highlight important and urgent notices.
            </p>
          </div>
        </div>
      </section>

      <footer className="relative z-10 py-6 text-center text-white/40 border-t border-white/10">
        © 2026 CampusNotice+ — Digital College Notice Board
      </footer>
    </div>
  );
};

export default Navbar;
