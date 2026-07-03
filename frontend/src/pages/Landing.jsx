import axios from "axios";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faBriefcase, faClipboardList, faCalendarCheck, faStar, 
  faLock, faChartBar, faCalendar, faCommentDots, faShield,
  faGraduationCap, faMicrophone, faMapMarkerAlt, faPhone,
  faEnvelope, faRocket, faCheck
} from "@fortawesome/free-solid-svg-icons";
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";
import slide4 from "../assets/slide4.jpg";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

function Counter({ end, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const stepTime = 16;
          const steps = duration / stepTime;
          const increment = end / steps;

          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, stepTime);
        } else {
          setCount(0);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <h2 ref={ref} className="text-4xl md:text-5xl font-bold text-blue-700">
      {count}{suffix}
    </h2>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const slides = [slide1, slide2, slide3, slide4];
const [currentSlide, setCurrentSlide] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, 4000);
  return () => clearInterval(interval);
}, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [enquiry, setEnquiry] = useState({ name: "", email: "", phone: "", message: "" });
const [enquirySent, setEnquirySent] = useState(false);

const handleEnquiryChange = (e) => {
  setEnquiry({ ...enquiry, [e.target.name]: e.target.value });
};

const handleEnquirySubmit = async (e) => {
  e.preventDefault();
  try {
    await axios.post("http://127.0.0.1:8000/api/enquiry/", enquiry);
    setEnquirySent(true);
    setEnquiry({ name: "", email: "", phone: "", message: "" });
  } catch (err) {
    alert("Something went wrong, please try again.");
  }
};

  return (
    <div className="bg-white">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all ${scrolled ? "bg-blue-800 shadow-lg" : "bg-blue-800/90 backdrop-blur"}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2" className="w-5 h-5">
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                <path d="M9 13h6" />
              </svg>
            </div>
            <span className="text-white font-bold text-2xl tracking-tight">Track<span className="text-yellow-300">Hire</span></span>
          </div>
          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-blue-100">
            <a href="#features" className="px-3 py-2 hover:text-white transition">Features</a>
            <a href="#how" className="px-3 py-2 hover:text-white transition">How It Works</a>
            <a href="#roles" className="px-3 py-2 hover:text-white transition">Who It's For</a>
            <a href="#faq" className="px-3 py-2 hover:text-white transition">FAQ</a>
          </div>
          <div className="flex gap-3">
            <button onClick={() => navigate("/login")} className="text-white px-4 py-2 text-sm font-medium hover:underline">Login</button>
            <button onClick={() => navigate("/register")} className="bg-yellow-400 text-blue-900 px-5 py-2 rounded-lg text-sm font-bold hover:bg-yellow-300 transition shadow-sm">
              Get Started Free
            </button>
          </div>
        </div>
      </nav>

      {/* Hero with floating images */}
<section className="relative pt-32 pb-24 overflow-hidden">
  {slides.map((slide, i) => (
    <div
      key={i}
      className="absolute inset-0 transition-opacity duration-1000"
      style={{
        backgroundImage: `linear-gradient(rgba(29,58,138,0.85), rgba(30,27,75,0.9)), url(${slide})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        opacity: currentSlide === i ? 1 : 0,
      }}
    />
  ))}

  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center relative z-10">
    <div>
      <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-blue-50 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
        <FontAwesomeIcon icon={faRocket} className="text-blue-300" /> Modern Applicant Tracking System
      </span>
      <h1 className="text-5xl font-bold text-white leading-tight mb-6">
        Hire Smarter. <br /> Track Faster. <br />
        <span className="text-yellow-300">All in One Place.</span>
      </h1>
      <p className="text-blue-100 text-lg mb-8 max-w-lg">
        A complete Applicant Tracking System that helps recruiters post jobs, manage candidates, and schedule interviews — without the spreadsheets.
      </p>
      <div className="flex gap-4 mb-8">
        <button onClick={() => navigate("/register")} className="bg-yellow-400 text-blue-900 px-7 py-3 rounded-lg font-bold hover:bg-yellow-300 transition shadow-lg shadow-yellow-500/20">
          Get Started Free
        </button>
        <button onClick={() => navigate("/login")} className="border-2 border-white text-white px-7 py-3 rounded-lg font-bold hover:bg-white hover:text-blue-800 transition">
          Login
        </button>
      </div>
      <div className="flex items-center gap-6 text-blue-100 text-sm">
        <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faCheck} className="text-green-400" /> Free to get started</span>
        <span className="flex items-center gap-1.5"><FontAwesomeIcon icon={faCheck} className="text-green-400" /> No credit card needed</span>
      </div>
    </div>

    {/* Floating Cards */}
    <div className="relative h-96 hidden md:block">

      {/* Job Card - top left */}
      <div className="absolute top-0 left-4 w-48 h-44 bg-yellow-400/80 rounded-2xl shadow-2xl p-4 animate-float-slow">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-2">
          <FontAwesomeIcon icon={faBriefcase} className="text-blue-600 text-lg" />
        </div>
        <p className="font-bold text-gray-700 text-sm">Frontend Developer</p>
        <p className="text-xs text-gray-600 mt-1">Open • Chennai</p>
        <span className="inline-block mt-3 text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">12 Applicants</span>
      </div>

      {/* Interview Card - right middle */}
      <div className="absolute top-16 right-0 w-52 h-44 bg-yellow-400/80 rounded-2xl shadow-2xl p-4 animate-float">
        <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-2">
          <FontAwesomeIcon icon={faCalendar} className="text-purple-600 text-lg" />
        </div>
        <p className="font-bold text-gray-700 text-sm">Interview Scheduled</p>
        <p className="text-xs text-gray-600 mt-1">Tomorrow, 10:00 AM</p>
      </div>

      {/* Feedback Card - bottom center */}
      <div className="absolute bottom-0 left-24 w-44 h-36 bg-yellow-400/80 rounded-2xl shadow-2xl p-4 animate-float-slower">
        <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center mb-2">
          <FontAwesomeIcon icon={faStar} className="text-yellow-500 text-lg" />
        </div>
        <p className="font-bold text-gray-700 text-sm">Feedback Received</p>
        <p className="text-xs text-gray-600 mt-1">Rating: 4.5/5</p>
      </div>

    </div>
  </div>

  {/* Slide Dots */}
  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
    {slides.map((_, i) => (
      <button
        key={i}
        onClick={() => setCurrentSlide(i)}
        className={`w-2.5 h-2.5 rounded-full transition ${currentSlide === i ? "bg-yellow-400 w-6" : "bg-white/50"}`}
      />
    ))}
  </div>
</section>
      

      {/* Counter Stats Section */}
      <section className="bg-white py-16 -mt-1 border-b">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { end: 500, suffix: "+", label: "Jobs Posted" },
            { end: 1200, suffix: "+", label: "Applications" },
            { end: 300, suffix: "+", label: "Interviews Done" },
            { end: 98, suffix: "%", label: "Satisfaction Rate" },
          ].map((s, i) => (
            <div key={i}>
              <Counter end={s.end} suffix={s.suffix} />
              <p className="text-gray-500 mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-gray-50 py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Platform</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">Everything You Need to Hire</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">One dashboard for job postings, applications, interviews, and feedback — built for recruiters, candidates, and interviewers alike.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
  { icon: faBriefcase, title: "Post Jobs Instantly", desc: "Create and publish job openings in seconds with full control over status and deadlines.", color: "bg-blue-100 text-blue-600" },
  { icon: faClipboardList, title: "Track Applications", desc: "See every candidate's status — Applied, Screening, Interview, Hired — in real time.", color: "bg-green-100 text-green-600" },
  { icon: faCalendarCheck, title: "Schedule Interviews", desc: "Link interviews directly to applications and assign interviewers with one click.", color: "bg-purple-100 text-purple-600" },
  { icon: faStar, title: "Collect Feedback", desc: "Interviewers submit structured ratings and comments tied to each interview.", color: "bg-yellow-100 text-yellow-600" },
  { icon: faLock, title: "Secure Access", desc: "Role-based JWT authentication keeps recruiter, candidate, and admin data separate.", color: "bg-red-100 text-red-600" },
  { icon: faChartBar, title: "Hiring Insights", desc: "Generate a clear picture of your pipeline without spreadsheets or guesswork.", color: "bg-orange-100 text-orange-600" },
].map((f, i) => (
  <div key={i} className="bg-white p-7 rounded-2xl shadow hover:shadow-xl transition transform hover:-translate-y-1">
    <div className={`w-12 h-12 flex items-center justify-center rounded-xl mb-4 ${f.color}`}>
      <FontAwesomeIcon icon={f.icon} className="text-xl" />
    </div>
    <h3 className="font-bold text-lg text-gray-800 mb-2">{f.title}</h3>
    <p className="text-gray-500 text-sm">{f.desc}</p>
  </div>
))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="bg-white py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Process</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">How It Works</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { step: "1", title: "Register", desc: "Sign up as a recruiter, candidate, or interviewer." },
              { step: "2", title: "Post or Apply", desc: "Recruiters post jobs, candidates apply with resumes." },
              { step: "3", title: "Interview", desc: "Schedule and conduct interviews directly in the app." },
              { step: "4", title: "Get Hired", desc: "Feedback collected, decisions made, candidate hired." },
            ].map((s, i) => (
              <div key={i} className="relative">
                <div className="w-14 h-14 bg-blue-700 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {s.step}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="roles" className="bg-gray-50 py-20 scroll-mt-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Who It's For</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">Built for Every Role</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
             { icon: faShield, color: "bg-red-100 text-red-600", role: "Admin", desc: "Full system oversight" },
{ icon: faBriefcase, color: "bg-blue-100 text-blue-600", role: "Recruiter", desc: "Post jobs & manage hiring" },
{ icon: faGraduationCap, color: "bg-green-100 text-green-600", role: "Candidate", desc: "Apply & track applications" },
{ icon: faMicrophone, color: "bg-purple-100 text-purple-600", role: "Interviewer", desc: "Conduct & review interviews" },
            ].map((r, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center hover:shadow-lg transition">
               <div className={`w-14 h-14 flex items-center justify-center rounded-2xl mx-auto mb-3 ${r.color}`}>
  <FontAwesomeIcon icon={r.icon} className="text-2xl" />
</div>
                <h3 className="font-bold text-gray-800">{r.role}</h3>
                <p className="text-gray-500 text-sm mt-1">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">What Recruiters Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Abdul Rahman.", role: "HR Manager", quote: "Cut our hiring time in half. Everything is finally in one place." },
              { name: "Sanju sri.", role: "Talent Lead", quote: "Scheduling interviews used to be chaos — now it's just a few clicks." },
              { name: "Kabilan.", role: "Recruiter", quote: "Candidates love seeing their status update in real time." },
            ].map((t, i) => (
              <div key={i} className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <p className="text-gray-600 italic mb-4">"{t.quote}"</p>
                <p className="font-bold text-gray-800">{t.name}</p>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-gray-50 py-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-blue-700 font-bold text-xs tracking-widest uppercase">Support</span>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {[
              { q: "Is TrackHire free to use?", a: "Yes, creating an account and posting jobs is completely free." },
              { q: "Can candidates track their application status?", a: "Yes, every status update is visible in real time on their dashboard." },
              { q: "Is my data secure?", a: "Yes, we use JWT-based authentication and role-based access control." },
            ].map((f, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                <h3 className="font-bold text-gray-800">{f.q}</h3>
                <p className="text-gray-500 text-sm mt-2">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
<section className="bg-white py-20">
  <div className="max-w-2xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">Have a Question?</h2>
    <p className="text-center text-gray-500 mb-10">Send us an enquiry and our team will get back to you shortly.</p>

    {enquirySent && (
      <div className="bg-green-100 text-green-700 p-4 rounded-lg mb-6 text-center">
        ✅ Thank you! Your enquiry has been submitted.
      </div>
    )}

    <form onSubmit={handleEnquirySubmit} className="bg-gray-50 p-8 rounded-2xl shadow space-y-4">
      <input
        type="text" name="name" placeholder="Your Name" value={enquiry.name}
        onChange={handleEnquiryChange} required
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
      />
      <input
        type="email" name="email" placeholder="Your Email" value={enquiry.email}
        onChange={handleEnquiryChange} required
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
      />
      <input
        type="text" name="phone" placeholder="Phone Number" value={enquiry.phone}
        onChange={handleEnquiryChange}
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
      />
      <textarea
        name="message" placeholder="Your Message" rows="4" value={enquiry.message}
        onChange={handleEnquiryChange} required
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:border-blue-500"
      />
      <button type="submit" className="w-full bg-blue-700 text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition">
        Submit Enquiry
      </button>
    </form>
  </div>
</section>

      {/* CTA */}
      <section className="bg-blue-800 py-16 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to streamline your hiring?</h2>
        <p className="text-blue-100 mb-8">Join recruiters who manage their entire pipeline in one dashboard.</p>
        <button onClick={() => navigate("/register")} className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-bold hover:bg-yellow-300 transition">
          Create Free Account
        </button>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 pt-14 pb-6">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10 mb-10">
          <div>
            <h3 className="text-white font-bold text-xl mb-3">Track<span className="text-yellow-400">Hire</span></h3>
            <p className="text-sm text-gray-400">A smart recruitment and applicant tracking platform built for modern hiring teams.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/login" className="hover:text-yellow-400">Login</a></li>
              <li><a href="/register" className="hover:text-yellow-400">Register</a></li>
              <li><a href="/dashboard" className="hover:text-yellow-400">Dashboard</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Modules</h4>
            <ul className="space-y-2 text-sm">
              <li>Job Postings</li>
              <li>Applications</li>
              <li>Interviews</li>
              <li>Feedback</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm">
             <li className="flex items-center gap-2"><FontAwesomeIcon icon={faMapMarkerAlt} className="text-yellow-400" /> Coimbatore, Tamil Nadu</li>
<li className="flex items-center gap-2"><FontAwesomeIcon icon={faPhone} className="text-yellow-400" /> +91 98765 43210</li>
<li className="flex items-center gap-2"><FontAwesomeIcon icon={faEnvelope} className="text-yellow-400" /> support@trackhire.com</li>
            </ul>
          </div>
        </div>
        <div className="text-center text-xs text-gray-500 border-t border-gray-800 pt-5">
          © 2026 TrackHire ATS. Built with Django REST Framework & React JS.
        </div>
      </footer>
    </div>
  );
}