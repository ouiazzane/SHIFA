import { useNavigate } from "react-router-dom";

const PractitionerCard = ({ practitioner }: any) => {
  const navigate = useNavigate();

  return (
    <div className="
      group
      bg-white/80
      backdrop-blur-xl
      border border-white/60
      rounded-2xl
      shadow-lg
      hover:shadow-2xl
      transition-all duration-300
      overflow-hidden
      transform hover:-translate-y-1
    ">

      {/* Zone clic → page détail */}
      <div
        className="cursor-pointer"
        onClick={() => navigate(`/practitioners/${practitioner._id}`)}
      >
        <div className="relative overflow-hidden">

          <img
            src={practitioner.photo}
            alt={`${practitioner.prenom} ${practitioner.nom}`}
            className="w-full h-48 object-cover rounded-t-2xl group-hover:scale-110 transition-transform duration-500"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Experience */}
          <div className="
            absolute top-3 right-3
            bg-white/90 backdrop-blur-sm
            rounded-full px-3 py-1
            text-xs font-semibold
            text-cyan-600
          ">
            {practitioner.anneesExperience} ans
          </div>
        </div>

        {/* Infos */}
        <div className="p-5">

          <h3 className="text-xl font-bold mb-1 text-gray-800">
            {practitioner.prenom} {practitioner.nom}
          </h3>

          {/* spécialité */}
          <div className="flex items-center gap-2 mb-3">

            <span className="inline-flex items-center gap-1 text-sm text-cyan-600 font-medium">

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
          <div className="flex items-center gap-2 text-sm text-gray-500">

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
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>

            <span>Disponible dès maintenant</span>
          </div>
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
            bg-cyan-500
            hover:bg-cyan-600
            text-white
            py-3
            rounded-xl
            transition-all
            duration-300
            transform
            hover:scale-105
            font-semibold
            shadow-md
          "
        >
          <div className="flex items-center justify-center gap-2">
            Voir disponibilités
          </div>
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
            border-2 border-pink-400
            text-pink-500
            hover:bg-pink-500
            hover:text-white
            py-3
            rounded-xl
            transition-all
            duration-300
            transform
            hover:scale-105
            font-semibold
          "
        >
          <div className="flex items-center justify-center gap-2">
            Prendre rendez-vous
          </div>
        </button>

      </div>
    </div>
  );
};

export default PractitionerCard;