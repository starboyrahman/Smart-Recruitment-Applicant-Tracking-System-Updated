import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const inputClass =
  "w-full border border-gray-200 rounded-xl p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500";
const labelClass = "block text-gray-700 font-semibold text-sm mb-2";

export default function CreateJob() {
  const [form, setForm] = useState({
    title: "",
    company_name: "",
    description: "",
    requirements: "",
    location: "",
    salary_min: "",
    salary_max: "",
    deadline: "",
    status: "open",
});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("access");
      await axios.post("http://127.0.0.1:8000/api/jobs/", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuccess("Job posted successfully!");
      setTimeout(() => navigate("/dashboard"), 2000);
    } catch (err) {
      setError("Failed to post job! Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        links={[
          { to: "/dashboard", label: "Dashboard" },
          { to: "/jobs", label: "Jobs" },
          { to: "/applications", label: "Applications" },
        ]}
      />

      <div className="max-w-2xl mx-auto px-6 py-8">
        <div className="mb-6">
          <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Recruiter Panel</span>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">Post a New Job 💼</h2>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          {error && (
            <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg mb-4">
              {error}
            </div>
          )}
          {success && (
            <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 p-3 rounded-lg mb-4">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className={labelClass}>Job Title</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                className={inputClass}
                required
              />
            </div>

            <div className="mb-4">
              <label className={labelClass}>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Job description..."
                rows="4"
                className={inputClass}
                required
              />
            </div>

            <div className="mb-4">
              <label className={labelClass}>Requirements</label>
              <textarea
                name="requirements"
                value={form.requirements}
                onChange={handleChange}
                placeholder="Job requirements..."
                rows="4"
                className={inputClass}
                required
              />
            </div>

            <div className="mb-4">
              <label className={labelClass}>Location</label>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Chennai, Tamil Nadu"
                className={inputClass}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className={labelClass}>Min Salary</label>
                <input
                  type="number"
                  name="salary_min"
                  value={form.salary_min}
                  onChange={handleChange}
                  placeholder="Min salary"
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Max Salary</label>
                <input
                  type="number"
                  name="salary_max"
                  value={form.salary_max}
                  onChange={handleChange}
                  placeholder="Max salary"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className={labelClass}>Deadline</label>
              <input
                type="date"
                name="deadline"
                value={form.deadline}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="mb-4">
  <label className="block text-gray-700 font-bold mb-2">Company Name</label>
  <input
    type="text"
    name="company_name"
    value={form.company_name}
    onChange={handleChange}
    placeholder="e.g. TrackHire Solutions"
    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
    required
  />
</div>

            <div className="mb-6">
              <label className={labelClass}>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="open">Open</option>
                <option value="closed">Closed</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-3 rounded-xl font-bold hover:bg-blue-800 transition"
            >
              Post Job
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
