import { Outlet, Link } from "react-router-dom";
import { HeartPulse } from "lucide-react";

function PatientLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-pink-50">

      {/* ================= HEADER (GLOBAL) ================= */}
      <header className="w-full border-b border-gray-200 bg-white/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center shadow-sm">
              <HeartPulse className="text-cyan-600 w-5 h-5" />
            </div>
            <h1 className="text-gray-800 font-semibold text-lg">
              Espace Patient
            </h1>
          </div>

          {/* NAV */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <Link to="/accueilpatient" className="text-cyan-500 hover:text-cyan-600">
              Accueil
            </Link>

            <Link to="/praticiens" className="text-gray-600 hover:text-cyan-500">
              Praticiens
            </Link>

            <Link to="/my-appointments" className="text-gray-600 hover:text-cyan-500">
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
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-full text-sm font-medium transition shadow-md"
          >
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