import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const inputClass =
  "w-full border border-gray-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500";
const labelClass = "block text-gray-700 font-semibold text-sm mb-2";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "candidate",
    phone: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/auth/register/", form);
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setError("Registration failed! Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Brand panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-blue-800 flex-col justify-between p-12 text-white">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2" className="w-5 h-5">
              <rect x="2" y="7" width="20" height="14" rx="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              <path d="M9 13h6" />
            </svg>
          </div>
          <span className="font-bold text-2xl tracking-tight">Track<span className="text-yellow-300">Hire</span></span>
        </div>
        <div>
          <h1 className="text-3xl font-bold leading-tight mb-4">Hire smarter. Track faster.</h1>
          <p className="text-blue-100">Create your free account as a recruiter, candidate, or interviewer and get started in minutes.</p>
        </div>
        <p className="text-blue-200 text-sm">© 2026 TrackHire ATS</p>
      </div>

      {/* Form panel */}
      <div className="flex-1 flex items-center justify-center p-6 py-10">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm w-full max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-1">Create your account</h1>
          <p className="text-gray-500 text-sm mb-6">Free forever. No credit card required.</p>

          {error && (
            <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className={labelClass}>Username</label>
              <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Enter username"
                className={inputClass}
                required
              />
            </div>
            <div className="mb-4">
              <label className={labelClass}>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter email"
                className={inputClass}
                required
              />
            </div>
            <div className="mb-4">
              <label className={labelClass}>Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter password"
                className={inputClass}
                required
              />
            </div>
            <div className="mb-4">
              <label className={labelClass}>Phone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={inputClass}
              />
            </div>
            <div className="mb-6">
              <label className={labelClass}>Role</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="candidate">Candidate</option>
                <option value="recruiter">Recruiter</option>
                <option value="interviewer">Interviewer</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-3 rounded-xl font-bold hover:bg-blue-800 transition"
            >
              Register
            </button>
          </form>
          <p className="text-center mt-6 text-gray-500 text-sm">
            Already have an account?{" "}
            <a href="/login" className="text-blue-700 font-bold hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
