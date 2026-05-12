import { Link } from "react-router-dom";
import {
  

  LogIn,
  HeartPulse,
} from "lucide-react";

import heroImg from "../images/praticien.png";

function HomePage() {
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
              Cabinet Pédiatrique
            </h1>
          </div>

          {/* NAVBAR */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">

           

         

           
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-3">

            <Link
              to="/login"
              className="
                flex items-center gap-2
                text-gray-700
                hover:text-cyan-500
                text-sm
                transition
              "
            >
              <LogIn className="w-4 h-4" />
              Connexion
            </Link>

            <Link
              to="/register"
              className="
                bg-cyan-400
                hover:bg-cyan-500
                text-white
                px-5 py-2
                rounded-full
                text-sm
                font-medium
                transition
                shadow-md
              "
            >
              Inscription
            </Link>
          </div>
        </div>
      </header>

      {/* =========================
          HERO SECTION
      ========================== */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <div>

            {/* BADGE */}
            <div
              className="
                inline-flex
                items-center
                bg-cyan-100
                text-cyan-600
                px-4 py-2
                rounded-full
                text-sm
                font-medium
                mb-6
              "
            >
              Cabinet de Pédiatrie Moderne
            </div>

            {/* TITLE */}
            <h2
              className="
                text-5xl
                font-bold
                text-gray-800
                leading-tight
                mb-6
              "
            >
              Prenez soin de la santé de vos enfants
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                text-gray-500
                text-lg
                leading-relaxed
                mb-8
                max-w-xl
              "
            >
              Notre équipe de pédiatres expérimentés offre des soins
              de qualité dans un environnement chaleureux et rassurant,
              adapté aux besoins de vos enfants.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4">

              {/* RDV */}
              <Link
                to="/my-appointments"
                className="
                  bg-cyan-400
                  hover:bg-cyan-500
                  text-white
                  px-6 py-3
                  rounded-xl
                  font-medium
                  flex items-center gap-2
                  shadow-lg shadow-cyan-200
                  transition
                "
              >
                
                Inscription
              </Link>

              {/* PRATICIENS */}
              <Link
                to="/login"
                className="
                  bg-white
                  border border-gray-200
                  hover:border-cyan-300
                  hover:text-cyan-500
                  text-gray-700
                  px-6 py-3
                  rounded-xl
                  font-medium
                  transition
                "
              >
                Connexion
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative">

            {/* BG EFFECT */}
            <div
              className="
                absolute
                -inset-4
                bg-gradient-to-r
                from-cyan-200/40
                to-pink-200/40
                blur-3xl
                rounded-[40px]
              "
            />

            {/* IMAGE CARD */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[32px]
                shadow-[0_20px_80px_-20px_rgba(0,0,0,0.25)]
                border border-white/50
              "
            >
              <img
                src={heroImg}
                alt="Pédiatre"
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;