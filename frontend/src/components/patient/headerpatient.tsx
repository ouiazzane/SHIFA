import { Outlet, Link } from "react-router-dom";
import { HeartPulse, Home, Stethoscope, CalendarCheck, LogOut } from "lucide-react";

function PatientLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50">

      {/* ================= HEADER (GLOBAL) ================= */}
      <header className="w-full border-b border-sky-100 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-4">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-400 to-sky-300 flex items-center justify-center shadow-md">
              <HeartPulse className="text-white w-5 h-5" />
            </div>
            <h1 className="text-slate-800 font-bold text-lg tracking-tight">
              Espace Patient
            </h1>
          </div>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium bg-white/50 rounded-xl p-1">
            <Link 
              to="/accueilpatient" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-all"
            >
              <Home className="w-4 h-4" />
              Accueil
            </Link>

            <Link 
              to="/praticiens" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-all"
            >
              <Stethoscope className="w-4 h-4" />
              Praticiens
            </Link>

            <Link 
              to="/my-appointments" 
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-600 hover:bg-sky-50 hover:text-sky-600 transition-all"
            >
              <CalendarCheck className="w-4 h-4" />
              Mes Rendez-vous
            </Link>
          </nav>

          {/* LOGOUT */}
          <button
            onClick={() => {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              window.location.href = "/login";
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-rose-400 to-rose-500 hover:from-rose-500 hover:to-rose-600 text-white px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-md hover:shadow-lg"
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>

        </div>
      </header>

      {/* ================= PAGE CONTENT ================= */}
      <main>
        <Outlet />
      </main>

    </div>
  );
}

export default PatientLayout;