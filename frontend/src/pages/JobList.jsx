import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [appliedJobIds, setAppliedJobIds] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

 useEffect(() => {
  const userData = localStorage.getItem("user");
  if (userData) setUser(JSON.parse(userData));

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("access");
      const [jobsRes, appsRes] = await Promise.all([
        axios.get("http://127.0.0.1:8000/api/jobs/", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        axios.get("http://127.0.0.1:8000/api/applications/", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);
      const openJobs = jobsRes.data.filter((job) => job.status === "open");
      setJobs(openJobs);
      setAppliedJobIds(appsRes.data.map((app) => app.job));
    } catch (err) {
      setError("Failed to load jobs. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        user={user}
        links={[
          { to: "/dashboard", label: "Dashboard" },
          { to: "/jobs", label: "Jobs" },
          { to: "/applications", label: "Applications" },
        ]}
      />

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="mb-6">
          <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Careers</span>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">Available Jobs</h2>
          <p className="text-gray-500 text-sm mt-1">Find your next opportunity and apply today!</p>
        </div>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search by title or location..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-gray-200 rounded-xl p-3 mb-6 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
        />

        {/* States */}
        {loading && (
          <div className="text-center text-gray-400 py-12">Loading jobs...</div>
        )}
        {error && (
          <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg mb-4">{error}</div>
        )}
        {!loading && filteredJobs.length === 0 && (
          <div className="text-center text-gray-400 py-12">No jobs found.</div>
        )}

        {/* Job Cards */}
        <div className="flex flex-col gap-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-100 transition p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              {/* Job Info */}
              <div>
                <h3 className="text-lg font-bold text-gray-800">{job.title}</h3>
                <p className="text-gray-500 mt-1 text-sm">📍 {job.location}</p>

                {job.salary_min && job.salary_max && (
                  <p className="text-emerald-600 font-semibold mt-1 text-sm">
                    💰 ₹{Number(job.salary_min).toLocaleString()} – ₹{Number(job.salary_max).toLocaleString()}
                  </p>
                )}

                {job.deadline && (
                  <p className="text-red-400 text-xs mt-1">
                    ⏳ Apply by: {new Date(job.deadline).toLocaleDateString()}
                  </p>
                )}

                <p className="text-gray-600 mt-2 text-sm line-clamp-2">{job.description}</p>
              </div>

              {/* Apply Button */}
              {appliedJobIds.includes(job.id) ? (
  <span className="bg-emerald-50 text-emerald-700 px-6 py-2.5 rounded-lg font-bold text-sm whitespace-nowrap text-center">
    ✓ Applied
  </span>
) : (
  <button
    onClick={() => navigate(`/jobs/${job.id}/apply`)}
    className="bg-blue-700 text-white px-6 py-2.5 rounded-lg font-bold hover:bg-blue-800 transition whitespace-nowrap text-sm"
  >
    Apply Now
  </button>
)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
