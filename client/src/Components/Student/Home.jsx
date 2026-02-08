import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const Home = () => {
  const [notices, setNotices] = useState([]);

  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/notice/get");
      setNotices(res.data);
    } catch (error) {
      toast.error("Failed to load notices");
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  return (
    <div className="min-h-screen bg-black px-6 py-10 relative">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[800px] h-[800px] bg-yellow-400/10 blur-[220px] rounded-full" />

      <div className="relative z-10 max-w-4xl mx-auto">

        <h1 className="text-4xl font-extrabold text-white mb-10">
          All Notices
        </h1>

        {notices.length === 0 ? (
          <p className="text-white/50">No notices available</p>
        ) : (
          <div className="space-y-6">
            {notices.map((n) => (
              <div
                key={n._id}
                className={`bg-[#050505] border rounded-2xl p-6 shadow-2xl
                  ${
                    n.isImportant
                      ? "border-yellow-400/60"
                      : "border-white/10"
                  }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl font-bold text-white">
                    {n.title}
                  </h2>

                  {n.isImportant && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold
                                     bg-yellow-400 text-black">
                      IMPORTANT
                    </span>
                  )}
                </div>

                <p className="text-sm text-white/50 mt-1">
                  Department:{" "}
                  <span className="text-white/80">{n.department}</span>
                </p>

                <p className="mt-4 text-white/70 leading-relaxed">
                  {n.desc}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
