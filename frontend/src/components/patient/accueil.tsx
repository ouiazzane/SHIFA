import { Link } from "react-router-dom";
import {
  Calendar,
  HeartPulse,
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
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-pink-50">

      {/* =========================
          HEADER
      ========================== */}
      <header className="w-full border-b border-gray-200 bg-white/70 backdrop-blur-md">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LOGO */}
          <div className="flex items-center gap-3">

            <div
              className="
                w-10 h-10
                rounded-full
                bg-cyan-100
                flex items-center justify-center
                shadow-sm
              "
            >
              <HeartPulse className="text-cyan-600 w-5 h-5" />
            </div>

            <h1 className="text-gray-800 font-semibold text-lg">
              Espace Patient
            </h1>
          </div>

          {/* NAVBAR */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">

            <Link
              to="/"
              className="text-cyan-500 hover:text-cyan-600 transition"
            >
              Accueil
            </Link>

            <Link
              to="/praticiens"
              className="text-gray-600 hover:text-cyan-500 transition"
            >
              Praticiens
            </Link>

            <Link
              to="/my-appointments"
              className="text-gray-600 hover:text-cyan-500 transition"
            >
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
    bg-red-500
    hover:bg-red-600
    text-white
    px-5
    py-2
    rounded-full
    text-sm
    font-medium
    transition
    shadow-md
  "
>
  Déconnexion
</button>
        </div>
      </header>

      {/* =========================
          MAIN CONTENT
      ========================== */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        {/* TITLE */}
        <div className="mb-12">

          <h2 className="text-4xl font-bold text-gray-800 mb-3">
            Bonjour 👋
          </h2>

          <p className="text-gray-500 text-lg">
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
              relative
              overflow-hidden
              bg-white/80
              backdrop-blur-xl
              border border-white/60
              rounded-[32px]
              shadow-[0_20px_80px_-20px_rgba(0,0,0,0.15)]
              p-10
              hover:scale-[1.02]
              transition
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
                bg-cyan-100
                rounded-full
                blur-3xl
                opacity-40
              "
            />

            {/* ICON */}
            <div
              className="
                relative
                w-20 h-20
                rounded-3xl
                bg-cyan-100
                flex items-center justify-center
                mb-8
              "
            >
              <Calendar className="w-10 h-10 text-cyan-600" />
            </div>

            {/* NUMBER */}
            <h3
              className="
                relative
                text-7xl
                font-bold
                text-cyan-600
                mb-4
              "
            >
              {loading ? "..." : rdvsCount}
            </h3>

            {/* TEXT */}
            <h4 className="relative text-2xl font-bold text-gray-800 mb-3">
              Mes rendez-vous
            </h4>

            <p className="relative text-gray-500 leading-relaxed">
              Consultez, modifiez ou annulez
              vos rendez-vous médicaux.
            </p>

            {/* BUTTON */}
            <div
              className="
                relative
                mt-8
                inline-flex
                items-center
                gap-2
                bg-cyan-50
                text-cyan-600
                px-5 py-3
                rounded-full
                text-sm
                font-medium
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
              relative
              overflow-hidden
              bg-white/80
              backdrop-blur-xl
              border border-white/60
              rounded-[32px]
              shadow-[0_20px_80px_-20px_rgba(0,0,0,0.15)]
              p-10
              hover:scale-[1.02]
              transition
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
                bg-pink-100
                rounded-full
                blur-3xl
                opacity-40
              "
            />

            {/* ICON */}
            <div
              className="
                relative
                w-20 h-20
                rounded-3xl
                bg-pink-100
                flex items-center justify-center
                mb-8
                text-4xl
              "
            >
              👩‍⚕️
            </div>

            {/* TITLE */}
            <h3 className="relative text-3xl font-bold text-gray-800 mb-4">
              Nos praticiens
            </h3>

            {/* TEXT */}
            <p className="relative text-gray-500 leading-relaxed">
              Découvrez les spécialistes disponibles
              et prenez un rendez-vous rapidement.
            </p>

            {/* BUTTON */}
            <div
              className="
                relative
                mt-8
                inline-flex
                items-center
                gap-2
                bg-pink-50
                text-pink-600
                px-5 py-3
                rounded-full
                text-sm
                font-medium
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