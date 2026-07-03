import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function ApplicationList() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) { navigate("/login"); return; }
    setUser(JSON.parse(userData));
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get("http://127.0.0.1:8000/api/applications/", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem("access");
      await axios.patch(`http://127.0.0.1:8000/api/applications/${id}/`, { status }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchApplications();
    } catch (err) {
      console.error(err);
    }
  };

  const statusColor = (status) => {
    const colors = {
      applied: "bg-blue-100 text-blue-600",
      screening: "bg-yellow-100 text-yellow-600",
      interview: "bg-purple-100 text-purple-600",
      offered: "bg-green-100 text-green-600",
      rejected: "bg-red-100 text-red-600",
      hired: "bg-emerald-100 text-emerald-700",
    };
    return colors[status] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-blue-700 text-white px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">TrackHire ATS</h1>
        <div className="flex gap-4">
          <button onClick={() => navigate("/dashboard")} className="bg-white text-blue-700 px-4 py-2 rounded-lg font-bold hover:bg-gray-100 transition">
            Dashboard
          </button>
          <button onClick={() => { localStorage.clear(); navigate("/login"); }} className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-red-600 transition">
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto p-8">
       <h2 className="text-2xl font-bold text-gray-700 mb-6">
  {user?.role === "candidate"
    ? "My Applications 📋"
    : "All Applications 📋"}
</h2>

        {loading ? (
          <p className="text-gray-500 text-center py-10">Loading applications...</p>
        ) : applications.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-10 text-center">
            <p className="text-gray-500 text-lg">No applications yet!</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-blue-700 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold">#</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Candidate</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Job Title</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Company</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Applied On</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">Status</th>
                 {(user?.role === "admin" || user?.role === "recruiter") && (
  <th className="px-6 py-4 text-left text-sm font-semibold">Action</th>
)}

{(user?.role === "admin" || user?.role === "recruiter") && (
  <th className="px-6 py-4 text-left text-sm font-semibold">Resume</th>
)}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {applications.map((app, i) => (
                  <tr key={app.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm text-gray-500">{i + 1}</td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-800">{app.candidate?.username}</p>
                      <p className="text-xs text-gray-400">{app.candidate?.email}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-medium">{app.job_title || "—"}</td>
                   <td className="px-6 py-4 text-sm text-gray-500">
  {app.company_name || "—"}
</td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {new Date(app.applied_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${statusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </td>
                   {(user?.role === "admin" || user?.role === "recruiter") && (
  <td className="px-6 py-4">
    <select
      value={app.status}
      onChange={(e) => updateStatus(app.id, e.target.value)}
      className="text-xs border border-gray-300 rounded-lg px-2 py-1"
    >
      <option value="applied">Applied</option>
      <option value="screening">Screening</option>
      <option value="interview">Interview</option>
      <option value="offered">Offered</option>
      <option value="rejected">Rejected</option>
      <option value="hired">Hired</option>
    </select>
  </td>
)}
                   {(user?.role === "admin" || user?.role === "recruiter") && (
  <td className="px-6 py-4">
    {app.resume ? (
      <a
        href={`http://127.0.0.1:8000${app.resume}`}
        target="_blank"
        rel="noreferrer"
        className="text-blue-600 text-xs font-semibold hover:underline"
      >
        View Resume
      </a>
    ) : "—"}
  </td>
)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}