import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";

const EditNotice = ({ notice, refresh, close }) => {
  const [form, setForm] = useState({
    title: notice.title,
    desc: notice.desc,
    department: notice.department,
    isImportant: notice.isImportant,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
     const res =  await axios.put(
        `http://localhost:3000/api/notice/edit/${notice._id}`, // Correct backend route
        form
      );
      toast.success("Notice updated successfully");
      refresh();
      close();   
    } catch (error) {
      toast.error("Update failed");
      console.error(error);
    }
  };

  return (
    <form
      onSubmit={handleUpdate}
      className="bg-gray-100 p-4 rounded shadow space-y-3"
    >
      <h3 className="text-lg font-semibold">Edit Notice</h3>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        className="w-full p-2 border rounded"
        placeholder="Title"
        required
      />

      <textarea
        name="desc"
        value={form.desc}
        onChange={handleChange}
        className="w-full p-2 border rounded"
        placeholder="Description"
        rows={3}
        required
      />

      <select
        name="department"
        value={form.department}
        onChange={handleChange}
        className="w-full p-2 border rounded"
      >
        <option value="ALL">ALL</option>
        <option value="CSE">CSE</option>
        <option value="ECE">ECE</option>
        <option value="MECH">MECH</option>
        <option value="CIVIL">CIVIL</option>
      </select>

      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="isImportant"
          checked={form.isImportant}
          onChange={handleChange}
        />
        Important
      </label>

      <div className="flex gap-2 mt-2">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-1 rounded"
        >
          Update
        </button>
        <button
          type="button"
          onClick={close}
          className="bg-gray-500 text-white px-4 py-1 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditNotice;
