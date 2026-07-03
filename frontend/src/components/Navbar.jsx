import { useNavigate } from "react-router-dom";

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#1d4ed8" strokeWidth="2" className="w-5 h-5">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <path d="M9 13h6" />
        </svg>
      </div>
      <span className="text-white font-bold text-xl tracking-tight">
        Track<span className="text-yellow-300">Hire</span>
      </span>
    </div>
  );
}

export default function Navbar({ user, links = [], showLogout = true }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-800 text-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between">
        <button onClick={() => navigate("/dashboard")} className="shrink-0">
          <Logo />
        </button>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.to}
              onClick={() => navigate(l.to)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-blue-100 hover:text-white hover:bg-white/10 transition"
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {user && (
            <div className="hidden sm:flex items-center gap-2 bg-white/10 pl-3 pr-1 py-1 rounded-full">
              <span className="text-sm text-blue-50">{user.username}</span>
              <span className="capitalize bg-yellow-400 text-blue-900 text-xs font-bold px-2.5 py-1 rounded-full">
                {user.role}
              </span>
            </div>
          )}
          {showLogout && (
            <button
              onClick={handleLogout}
              className="bg-white text-blue-800 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-50 transition"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
