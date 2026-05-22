import { Link } from "react-router-dom";
import {
  Calendar,
  HeartPulse,
  LogOut,
  Home,
  Stethoscope,
  CalendarCheck,
} from "lucide-react";

import { useEffect, useState } from "react";

import API from "../../api/axios";

function HomePagePatient() {

  const [rdvsCount, setRdvsCount] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  // Charger les rendez-vous du patient
  useEffect(() => {

    const fetchAppointments = async () => {
      try {

        const res = await API.get(
          "/rendezvous/my"
        );

        setRdvsCount(res.data.length);

      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();

  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50">

      {/* =========================
          HEADER
      ========================== */}
      <header className="w-full border-b border-sky-100 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between flex-wrap gap-4">

          {/* LOGO */}
          <div className="flex items-center gap-3">

            <div
              className="
                w-11 h-11
                rounded-xl
                bg-gradient-to-br from-sky-400 to-sky-300
                flex items-center justify-center
                shadow-md
              "
            >
              <HeartPulse className="text-white w-5 h-5" />
            </div>

            <h1 className="text-slate-800 font-bold text-lg tracking-tight">
              Espace Patient
            </h1>
          </div>

          {/* NAVBAR */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium bg-white/50 rounded-xl p-1">

            <Link
              to="/"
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
            className="
              flex items-center gap-2
              bg-gradient-to-r from-rose-400 to-rose-500
              hover:from-rose-500 hover:to-rose-600
              text-white
              px-5 py-2
              rounded-xl
              text-sm
              font-medium
              transition-all
              shadow-md hover:shadow-lg
            "
          >
            <LogOut className="w-4 h-4" />
            Déconnexion
          </button>
        </div>
      </header>

      {/* =========================
          MAIN CONTENT
      ========================== */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        {/* TITLE */}
        <div className="mb-12 text-center md:text-left">

          <h2 className="text-4xl font-bold text-slate-800 mb-3">
            Bonjour{" "}

            <span className="bg-gradient-to-r from-sky-500 to-rose-500 bg-clip-text text-transparent">
              {
                JSON.parse(
                  localStorage.getItem("user") || "{}"
                )?.nom || "Patient"
              }
            </span>

            <span className="text-4xl">👋</span>
          </h2>

          <p className="text-slate-500 text-lg">
            Bienvenue dans votre espace patient.
          </p>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* =========================
              RDV CARD
          ========================== */}
          <Link
            to="/my-appointments"
            className="
              group
              relative
              overflow-hidden
              bg-white/80
              backdrop-blur-xl
              border border-sky-100
              rounded-2xl
              shadow-lg hover:shadow-xl
              p-8
              hover:-translate-y-1
              transition-all
              duration-300
            "
          >

            {/* BG EFFECT */}
            <div
              className="
                absolute
                top-0
                right-0
                w-40
                h-40
                bg-gradient-to-br from-sky-200 to-sky-100
                rounded-full
                blur-3xl
                opacity-40
                group-hover:opacity-60
                transition-opacity
              "
            />

            {/* ICON */}
            <div
              className="
                relative
                w-16 h-16
                rounded-xl
                bg-gradient-to-br from-sky-100 to-sky-50
                flex items-center justify-center
                mb-6
              "
            >
              <Calendar className="w-8 h-8 text-sky-500" />
            </div>

            {/* NUMBER */}
            <h3
              className="
                relative
                text-6xl
                font-bold
                bg-gradient-to-r from-sky-500 to-sky-600
                bg-clip-text text-transparent
                mb-3
              "
            >
              {loading ? "..." : rdvsCount}
            </h3>

            {/* TEXT */}
            <h4 className="relative text-xl font-bold text-slate-800 mb-2">
              Mes rendez-vous
            </h4>

            <p className="relative text-slate-500 leading-relaxed text-sm">
              Consultez, modifiez ou annulez
              vos rendez-vous médicaux.
            </p>

            {/* BUTTON */}
            <div
              className="
                relative
                mt-6
                inline-flex
                items-center
                gap-2
                bg-sky-50
                text-sky-600
                px-4 py-2
                rounded-xl
                text-sm
                font-medium
                group-hover:bg-sky-100
                transition-all
              "
            >
              Voir mes rendez-vous →
            </div>
          </Link>

          {/* =========================
              SECOND CARD
          ========================== */}
          <Link
            to="/praticiens"
            className="
              group
              relative
              overflow-hidden
              bg-white/80
              backdrop-blur-xl
              border border-rose-100
              rounded-2xl
              shadow-lg hover:shadow-xl
              p-8
              hover:-translate-y-1
              transition-all
              duration-300
            "
          >

            {/* BG EFFECT */}
            <div
              className="
                absolute
                bottom-0
                left-0
                w-40
                h-40
                bg-gradient-to-tr from-rose-200 to-rose-100
                rounded-full
                blur-3xl
                opacity-40
                group-hover:opacity-60
                transition-opacity
              "
            />

            {/* ICON */}
            <div
              className="
                relative
                w-16 h-16
                rounded-xl
                bg-gradient-to-br from-rose-100 to-rose-50
                flex items-center justify-center
                mb-6
                text-3xl
              "
            >
              👩‍⚕️
            </div>

            {/* TITLE */}
            <h3 className="relative text-2xl font-bold text-slate-800 mb-3">
              Nos praticiens
            </h3>

            {/* TEXT */}
            <p className="relative text-slate-500 leading-relaxed text-sm">
              Découvrez les spécialistes disponibles
              et prenez un rendez-vous rapidement.
            </p>

            {/* BUTTON */}
            <div
              className="
                relative
                mt-6
                inline-flex
                items-center
                gap-2
                bg-rose-50
                text-rose-600
                px-4 py-2
                rounded-xl
                text-sm
                font-medium
                group-hover:bg-rose-100
                transition-all
              "
            >
              Voir les praticiens →
            </div>
          </Link>

        </div>
      </section>
    </div>
  );
}

export default HomePagePatient;