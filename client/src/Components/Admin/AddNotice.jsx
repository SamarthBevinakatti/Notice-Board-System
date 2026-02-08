import { useState } from "react";
import axios from "axios";

const AddNotice = () => {
  const [form, setForm] = useState({
    title: "",
    desc: "",
    department: "",
    isImportant: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:3000/api/notice/add",
      form
    );
    console.log(res.data);

    setForm({ title: "", desc: "", department: "", isImportant: false });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4 relative">

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[700px] h-[700px] bg-yellow-400/10 blur-[200px] rounded-full" />

      <div className="relative z-10 w-full max-w-4xl grid md:grid-cols-2
                      border border-white/10 rounded-2xl overflow-hidden shadow-2xl">

        <div className="hidden md:flex flex-col justify-center px-12 bg-[#0a0a0a]">
          <h1 className="text-4xl font-extrabold text-white mb-6 leading-snug">
            Add<br />Notice
          </h1>
          <p className="text-white/60 text-sm leading-relaxed">
            Publish important notices securely for students and departments.
          </p>

          <div className="mt-10 space-y-3 text-sm text-white/50">
            <p>✔ Department-wise notices</p>
            <p>✔ Mark important updates</p>
            <p>✔ Instant publishing</p>
          </div>
        </div>

        <div className="p-10 md:p-12 bg-[#050505]">
          <h2 className="text-3xl font-bold text-white mb-2">
            Create Notice
          </h2>
          <p className="text-white/50 text-sm mb-8">
            Fill in notice details below
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Notice Title"
              required
              className="w-full px-5 py-3 rounded-lg bg-black text-white
                         border border-white/20 focus:outline-none
                         focus:border-yellow-400 placeholder-white/40"
            />

            <textarea
              name="desc"
              value={form.desc}
              onChange={handleChange}
              placeholder="Notice Description"
              required
              rows={4}
              className="w-full px-5 py-3 rounded-lg bg-black text-white
                         border border-white/20 focus:outline-none
                         focus:border-yellow-400 placeholder-white/40 resize-none"
            />

            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              required
              className="w-full px-5 py-3 rounded-lg bg-black text-white
                         border border-white/20 focus:outline-none
                         focus:border-yellow-400"
            >
              <option value="">Select Department</option>
              <option value="BCA">BCA</option>
              <option value="ENC">ENC</option>
              <option value="END">END</option>
              <option value="ALL">ALL</option>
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
              Add Notice
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default AddNotice;
