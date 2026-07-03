import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(userData));
    fetchJobs();
    fetchApplications();
  }, []);

  const fetchJobs = async () => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get("http://127.0.0.1:8000/api/jobs/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get("http://127.0.0.1:8000/api/applications/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const hiredCount = applications.filter((a) => a.status === "hired").length;
  const interviewCount = applications.filter((a) => a.status === "interview").length;

  const stats = [
    { label: "Total Jobs", value: jobs.length, color: "text-blue-700", bg: "bg-blue-50" },
    { label: "Applications", value: applications.length, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Interviews", value: interviewCount, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Hired", value: hiredCount, color: "text-purple-600", bg: "bg-purple-50" },
  ];

  const navLinks =
  user?.role === "candidate"
    ? [
        { to: "/dashboard", label: "Dashboard" },
        { to: "/jobs", label: "Jobs" },
        { to: "/applications", label: "My Applications" },
      ]
    : user?.role === "interviewer"
    ? [
        { to: "/dashboard", label: "Dashboard" },
        { to: "/interviews", label: "Interviews" },
      ]
    : [
        { to: "/dashboard", label: "Dashboard" },
        { to: "/jobs", label: "Jobs" },
        { to: "/applications", label: "Applications" },
      ];

  return (
    <div className="min-h-screen bg-gray-50">
     <Navbar
  user={user}
  links={navLinks}
/>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Overview</span>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">
           Welcome back, {user?.username}
<i className="fas fa-hand-wave ml-2"></i>
          </h2>
          <p className="text-gray-500 text-sm mt-1">Here's what's happening with your hiring pipeline today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${s.bg} ${s.color} font-bold mb-3`}>
                #
              </div>
              <h3 className={`text-3xl font-bold ${s.color}`}>{s.value}</h3>
              <p className="text-gray-500 text-sm mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <button
            onClick={() => navigate("/jobs")}
            className="bg-blue-700 text-white p-5 rounded-2xl shadow-sm hover:bg-blue-800 transition text-center"
          >
           <div className="text-2xl mb-2">
  <i className="fas fa-briefcase"></i>
</div>
            <div className="font-bold text-sm">Browse Jobs</div>
          </button>
          {(user?.role === "admin" || user?.role === "recruiter") && (
  <button
    onClick={() => navigate("/applications")}
    className="bg-green-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-green-600 transition"
  >
    View Applications
  </button>
)}
          {user?.role === "candidate" && (
  <button
    onClick={() => navigate("/applications")}
    className="bg-emerald-600 text-white p-5 rounded-2xl shadow-sm hover:bg-emerald-700 transition text-center"
  >
    <div className="text-2xl mb-2">
  <i className="fas fa-clipboard-list"></i>
</div>
    <div className="font-bold text-sm">My Applications</div>
  </button>
)}
          {(user?.role === "admin" || user?.role === "recruiter") && (
  <button
    onClick={() => navigate("/jobs/create")}
    className="bg-purple-600 text-white p-5 rounded-2xl shadow-sm hover:bg-purple-700 transition text-center"
  >
    <div className="text-2xl mb-2">
  <i className="fas fa-user-plus"></i>
</div>
    <div className="font-bold text-sm">Post a Job</div>
  </button>
)}
        </div>

        {/* Jobs List */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-lg font-bold text-gray-800">Recent Job Listings</h2>
            {(user?.role === "admin" || user?.role === "recruiter") && (
  <button
    onClick={() => navigate("/jobs/create")}
    className="bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-800 transition"
  >
    + Post Job
  </button>
)}
          </div>
          {jobs.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No jobs available yet!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {jobs.map((job) => (
                <div key={job.id} className="border border-gray-100 rounded-xl p-4 hover:shadow-md hover:border-blue-100 transition">
                  <h3 className="font-bold text-gray-800">{job.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">
  <i className="fas fa-map-marker-alt mr-2"></i>
  {job.location}
</p>
                  {job.salary_min && job.salary_max && (
                    <p className="text-emerald-600 text-sm mt-1">
  <i className="fas fa-money-bill-wave mr-2"></i>
  ₹{Number(job.salary_min).toLocaleString()} – ₹{Number(job.salary_max).toLocaleString()}
</p>
                  )}
                  <span className={`text-xs px-2 py-1 rounded-full mt-2 inline-block font-semibold ${
                    job.status === "open" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-600"
                  }`}>
                    {job.status}
                  </span>
                  {user?.role === "candidate" && (
  <button
    onClick={() => navigate(`/jobs/${job.id}/apply`)}
    className="w-full mt-3 bg-blue-50 text-blue-700 py-2 rounded-lg hover:bg-blue-100 transition text-sm font-bold"
  >
    Apply Now
  </button>
)}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
