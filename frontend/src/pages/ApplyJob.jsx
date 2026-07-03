import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [resume, setResume] = useState(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const token = localStorage.getItem("access");
        const res = await axios.get(`http://127.0.0.1:8000/api/jobs/${id}/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setJob(res.data);
      } catch (err) {
        setError("Failed to load job details.");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) {
      setError("Please upload your resume!");
      return;
    }
    try {
      const token = localStorage.getItem("access");
      const formData = new FormData();
      formData.append("job", id);
      formData.append("resume", resume);
      formData.append("cover_letter", coverLetter);

      await axios.post("http://127.0.0.1:8000/api/applications/", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      setSuccess("Application submitted successfully! 🎉");
      setTimeout(() => navigate("/jobs"), 2000);
    } catch (err) {
      setError("Failed to submit application. Try again.");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>;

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
          <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Candidate Panel</span>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">Apply for this Role</h2>
        </div>

        {/* Job Info Card */}
        {job && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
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
            <hr className="my-4 border-gray-100" />
            <h3 className="font-bold text-gray-700 mb-1 text-sm">Job Description</h3>
            <p className="text-gray-600 text-sm">{job.description}</p>
            <h3 className="font-bold text-gray-700 mt-4 mb-1 text-sm">Requirements</h3>
            <p className="text-gray-600 text-sm">{job.requirements}</p>
          </div>
        )}

        {/* Application Form */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Submit Your Application 📝</h2>

          {error && <div className="bg-red-50 text-red-600 border border-red-100 p-3 rounded-lg mb-4">{error}</div>}
          {success && <div className="bg-emerald-50 text-emerald-700 border border-emerald-100 p-3 rounded-lg mb-4">{success}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold text-sm mb-2">
                Upload Resume <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setResume(e.target.files[0])}
                className="w-full border border-gray-200 rounded-xl p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                required
              />
              <p className="text-gray-400 text-xs mt-1">Accepted: PDF, DOC, DOCX</p>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold text-sm mb-2">Cover Letter (Optional)</label>
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Tell us why you're a great fit for this role..."
                rows="5"
                className="w-full border border-gray-200 rounded-xl p-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-3 rounded-xl font-bold hover:bg-blue-800 transition"
            >
              Submit Application 🚀
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
