import { useNavigate } from "react-router-dom";

const PractitionerCard = ({ practitioner }: any) => {
  const navigate = useNavigate();

  return (
    <div className="
      group
      bg-white
      border border-sky-100
      rounded-2xl
      shadow-md
      hover:shadow-xl
      transition-all duration-300
      overflow-hidden
      transform hover:-translate-y-1
    ">

      {/* Zone clic → page détail */}
      <div
        className="cursor-pointer p-5"
        onClick={() => navigate(`/practitioners/${practitioner._id}`)}
      >

        {/* Header avec icône */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-100 to-sky-50 flex items-center justify-center shadow-sm">
            <span className="text-3xl">👩‍⚕️</span>
          </div>

          {/* Experience Badge */}
          <div className="
            bg-sky-50
            rounded-full px-3 py-1.5
            text-xs font-semibold
            text-sky-600
            border border-sky-100
          ">
            📅 {practitioner.anneesExperience} ans
          </div>
        </div>

        {/* Infos */}
        <div>

          <h3 className="text-xl font-bold mb-1 text-slate-800">
            Dr. {practitioner.prenom} {practitioner.nom}
          </h3>

          {/* spécialité */}
          <div className="flex items-center gap-2 mb-3">

            <span className="inline-flex items-center gap-1.5 text-sm text-sky-600 font-medium bg-sky-50 px-2.5 py-1 rounded-lg">

              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>

              {practitioner.specialite}
            </span>
          </div>

          {/* disponibilité */}
          <div className="flex items-center gap-2 text-sm text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-lg w-fit">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span className="text-xs font-medium">Disponible dès maintenant</span>
          </div>

          {/* Description courte */}
          <p className="mt-4 text-sm text-slate-500 line-clamp-2">
            {practitioner.description || "Professionnel de santé dédié à votre bien-être et à celui de votre famille."}
          </p>

        </div>
      </div>

      {/* Buttons */}
      <div className="px-5 pb-5 flex flex-col gap-3">

        {/* Voir disponibilités */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/practitioners/${practitioner._id}?tab=slots`);
          }}
          className="
            w-full
            bg-gradient-to-r from-sky-400 to-sky-500
            hover:from-sky-500 hover:to-sky-600
            text-white
            py-2.5
            rounded-xl
            transition-all
            duration-300
            transform
            hover:scale-105
            font-semibold
            shadow-md hover:shadow-lg
            flex items-center justify-center gap-2
          "
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Voir disponibilités
        </button>

        {/* PRENDRE RDV */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/booking/${practitioner._id}`);
          }}
          className="
            w-full
            bg-white
            border-2 border-rose-300
            text-rose-500
            hover:bg-gradient-to-r hover:from-rose-400 hover:to-rose-500
            hover:text-white
            hover:border-rose-400
            py-2.5
            rounded-xl
            transition-all
            duration-300
            transform
            hover:scale-105
            font-semibold
            flex items-center justify-center gap-2
          "
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Prendre rendez-vous
        </button>

      </div>
    </div>
  );
};

export default PractitionerCard;