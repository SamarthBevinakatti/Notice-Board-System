import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const AdminDashboard = () => {
  const [notices, setNotices] = useState([]);
  const [counts, setCounts] = useState({
    total: 0,
    exam: 0,
    event: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/notice/get");
      const data = res.data;
      setNotices(data);

      const total = data.length;
      const exam = data.filter(
        (n) =>
          (n.category && n.category.toLowerCase() === "exam") ||
          n.title.toLowerCase().includes("exam")
      ).length;
      const event = data.filter(
        (n) =>
          (n.category && n.category.toLowerCase() === "event") ||
          n.title.toLowerCase().includes("fest") ||
          n.title.toLowerCase().includes("event")
      ).length;

      setCounts({ total, exam, event });
    } catch (error) {
      toast.error("Failed to load dashboard data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  if (loading) {
    return (
      <p className="min-h-screen flex items-center justify-center bg-[#0b0b0b] text-white/40">
        Loading dashboard...
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b0b0b] px-6 py-12">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-semibold text-white mb-8 tracking-wide">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-[#141414] border border-white/5 rounded-xl
                          p-6 hover:bg-[#181818] transition">
            <p className="text-sm text-white/50 mb-1">
              Total Notices
            </p>
            <p className="text-4xl font-semibold text-white">
              {counts.total}
            </p>
          </div>

          <div className="bg-[#141414] border border-white/5 rounded-xl
                          p-6 hover:bg-[#181818] transition">
            <p className="text-sm text-white/50 mb-1">
              Exam Notices
            </p>
            <p className="text-4xl font-semibold text-white">
              {counts.exam}
            </p>
          </div>

          <div className="bg-[#141414] border border-white/5 rounded-xl
                          p-6 hover:bg-[#181818] transition">
            <p className="text-sm text-white/50 mb-1">
              Event Notices
            </p>
            <p className="text-4xl font-semibold text-white">
              {counts.event}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
