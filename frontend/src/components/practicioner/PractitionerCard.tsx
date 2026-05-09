import { useNavigate } from "react-router-dom";

const PractitionerCard = ({ practitioner }: any) => {
  const navigate = useNavigate();

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">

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

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Experience */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-indigo-600">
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

            <span className="inline-flex items-center gap-1 text-sm text-indigo-600 font-medium">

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

            <span>
              Disponible dès maintenant
            </span>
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
            bg-gradient-to-r
            from-indigo-600
            to-purple-600
            hover:from-indigo-700
            hover:to-purple-700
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

            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>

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
            border-2
            border-indigo-600
            text-indigo-600
            hover:bg-indigo-600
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

            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M12 14v4m-2-2h4"
              />
            </svg>

            Prendre rendez-vous
          </div>
        </button>

      </div>
    </div>
  );
};

export default PractitionerCard;