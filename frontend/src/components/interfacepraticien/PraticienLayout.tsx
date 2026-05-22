import { Outlet, Link } from "react-router-dom";
import {
  HeartPulse,
  LayoutDashboard,
  CalendarCheck,
  CalendarDays,
  LogOut,
} from "lucide-react";

function PraticienLayout() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    localStorage.removeItem("role");

    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">

      {/* HEADER */}
      <header className="w-full border-b border-gray-200 bg-white/70 backdrop-blur-md sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center shadow-sm">
              <HeartPulse className="text-cyan-600 w-5 h-5" />
            </div>

            <div>
              <h1 className="text-gray-800 font-semibold text-lg">
                Espace Praticien
              </h1>
              <p className="text-xs text-gray-500">
                Gestion médicale
              </p>
            </div>

          </div>

          {/* NAVIGATION */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">

            <Link
              to="/praticien/dashboard"
              className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 transition"
            >
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link
              to="/praticien/disponibilites"
              className="flex items-center gap-2 text-gray-600 hover:text-cyan-600 transition"
            >
              <CalendarDays size={18} />
              Disponibilités
            </Link>

            <Link
              to="/praticien/rendezvous"
              className="flex items-center gap-2 text-gray-600 hover:text-cyan-600 transition"
            >
              <CalendarCheck size={18} />
              Rendez-vous
            </Link>

          </nav>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-full text-sm font-medium transition shadow-md"
          >
            <LogOut size={16} />
            Déconnexion
          </button>

        </div>

      </header>

      {/* CONTENT */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Outlet />
      </main>

    </div>
  );
}

export default PraticienLayout;