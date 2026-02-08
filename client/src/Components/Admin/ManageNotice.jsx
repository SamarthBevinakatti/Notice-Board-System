import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const ManageNotice = () => {
  const [notices, setNotices] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    desc: "",
    department: "ALL",
    isImportant: false,
  });

  const fetchNotices = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/notice/get");
      setNotices(res.data);
    } catch (error) {
      toast.error("Failed to fetch notices");
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editId) return;

    try {
      await axios.put(`http://localhost:3000/api/notice/edit/${editId}`, form);
      toast.success("Notice updated successfully");
      setEditId(null);
      setForm({ title: "", desc: "", department: "ALL", isImportant: false });
      fetchNotices();
    } catch (error) {
      toast.error("Update failed");
    }
  };

  const handleEdit = (notice) => {
    setEditId(notice._id);
    setForm({
      title: notice.title,
      desc: notice.desc,
      department: notice.department,
      isImportant: notice.isImportant,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this notice?")) return;

    try {
      await axios.delete(`http://localhost:3000/api/notice/delete/${id}`);
      toast.success("Notice deleted");
      fetchNotices();
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  return (
    <div className="min-h-screen bg-black px-6 py-10 relative">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[800px] h-[800px] bg-yellow-400/10 blur-[220px] rounded-full" />

      <div className="relative z-10 max-w-6xl mx-auto">

        <h1 className="text-4xl font-extrabold text-white mb-10">
          Manage Notices
        </h1>

        {editId && (
          <form
            onSubmit={handleUpdate}
            className="bg-[#050505] border border-white/10
                       rounded-2xl p-8 mb-12 shadow-2xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6">
              Edit Notice
            </h2>

            <div className="space-y-5">
              <input
                type="text"
                name="title"
                placeholder="Notice Title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full px-5 py-3 rounded-lg bg-black text-white
                           border border-white/20 focus:outline-none
                           focus:border-yellow-400 placeholder-white/40"
              />

              <textarea
                name="desc"
                placeholder="Notice Description"
                value={form.desc}
                onChange={handleChange}
                rows="4"
                required
                className="w-full px-5 py-3 rounded-lg bg-black text-white
                           border border-white/20 focus:outline-none
                           focus:border-yellow-400 placeholder-white/40 resize-none"
              />

              <select
                name="department"
                value={form.department}
                onChange={handleChange}
                className="w-full px-5 py-3 rounded-lg bg-black text-white
                           border border-white/20 focus:outline-none
                           focus:border-yellow-400"
              >
                <option value="ALL">ALL</option>
                <option value="BCA">BCA</option>
                <option value="ENC">ENC</option>
                <option value="END">END</option>
                <option value="CIVIL">CIVIL</option>
              </select>

              <label className="flex items-center gap-3 text-white/70 text-sm">
                <input
                  type="checkbox"
                  name="isImportant"
                  checked={form.isImportant}
                  onChange={handleChange}
                  className="accent-yellow-400 w-4 h-4"
                />
                Mark as Important
              </label>

              <button
                type="submit"
                className="w-full py-3 rounded-lg bg-yellow-400 text-black
                           font-bold tracking-wide hover:bg-yellow-300 transition"
              >
                Update Notice
              </button>
            </div>
          </form>
        )}

        <div className="bg-[#050505] border border-white/10
                        rounded-2xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-6">
            All Notices
          </h2>

          {notices.length === 0 ? (
            <p className="text-white/50">No notices available</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-white/80 border-collapse">
                <thead>
                  <tr className="bg-white/5">
                    <th className="p-3 border border-white/10">Title</th>
                    <th className="p-3 border border-white/10">Description</th>
                    <th className="p-3 border border-white/10">Department</th>
                    <th className="p-3 border border-white/10">Important</th>
                    <th className="p-3 border border-white/10">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {notices.map((notice) => (
                    <tr
                      key={notice._id}
                      className="text-center hover:bg-white/5 transition"
                    >
                      <td className="p-3 border border-white/10">
                        {notice.title}
                      </td>
                      <td className="p-3 border border-white/10">
                        {notice.desc}
                      </td>
                      <td className="p-3 border border-white/10">
                        {notice.department}
                      </td>
                      <td className="p-3 border border-white/10">
                        {notice.isImportant ? "⭐" : "—"}
                      </td>
                      <td className="p-3 border border-white/10 space-x-2">
                        <button
                          onClick={() => handleEdit(notice)}
                          className="px-4 py-1 rounded bg-yellow-400
                                     text-black font-semibold hover:bg-yellow-300"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(notice._id)}
                          className="px-4 py-1 rounded bg-red-600
                                     text-white hover:bg-red-500"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ManageNotice;
