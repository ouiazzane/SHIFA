import {
  useEffect,
  useState,
} from "react";

import {
  getPlanning,
} from "../../services/praticien.service";

function RendezVous() {

  const [rdvs, setRdvs] =
    useState<any[]>([]);

  const [date, setDate] =
    useState("");

  useEffect(() => {

    fetchPlanning();

  }, [date]);

  const fetchPlanning =
    async () => {

      try {

        const data =
          await getPlanning(date);

        setRdvs(data);

      } catch (err) {

        console.log(err);
      }
    };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-rose-50 p-6 space-y-8">

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/80 backdrop-blur-sm border border-sky-100 rounded-2xl p-5 shadow-md">

        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-sky-400 to-sky-300 p-2 rounded-xl shadow-sm">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-700">
            Mes Rendez-vous
          </h1>
        </div>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border border-sky-200 rounded-xl px-5 py-2.5 focus:outline-none focus:ring-2 focus:ring-sky-300 focus:border-transparent bg-white text-slate-700 shadow-sm"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-lg border border-sky-100 overflow-hidden">

        <div className="overflow-x-auto">
          <table className="w-full">

            <thead className="bg-gradient-to-r from-sky-50 to-rose-50 border-b border-sky-100">
              <tr className="text-left">

                <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                  Patient
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                  Téléphone
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                  Date
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                  Heure
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                  Motif
                </th>
                <th className="px-6 py-4 text-sm font-semibold text-slate-700">
                  Statut
                </th>

              </tr>
            </thead>

            <tbody>
              {rdvs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-400">
                    <div className="flex flex-col items-center gap-2">
                      <span className="text-4xl">📅</span>
                      <p>Aucun rendez-vous trouvé</p>
                    </div>
                   </td>
                 </tr>
              ) : (
                rdvs.map((rdv) => (

                  <tr
                    key={rdv._id}
                    className="border-t border-sky-50 hover:bg-sky-50/40 transition-colors"
                  >

                    <td className="px-6 py-4 text-slate-800 font-medium">
                      {rdv.patientId?.nom}{" "}
                      {rdv.patientId?.prenom}
                     </td>

                    <td className="px-6 py-4 text-slate-600">
                      {rdv.patientId?.telephone}
                     </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sky-400">📅</span>
                        <span className="text-slate-700">
                          {new Date(
                            rdv.date
                          ).toLocaleDateString()}
                        </span>
                      </div>
                     </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sky-400">🕒</span>
                        <span className="text-slate-700 font-medium">
                          {rdv.heure}
                        </span>
                      </div>
                     </td>

                    <td className="px-6 py-4">
                      <span className="inline-block px-2.5 py-1 bg-sky-50 text-sky-700 rounded-lg text-sm">
                        {rdv.motif}
                      </span>
                     </td>

                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                        rdv.statut === "confirmé" ? "bg-emerald-100 text-emerald-700" :
                        rdv.statut === "en attente" ? "bg-amber-100 text-amber-700" :
                        rdv.statut === "terminé" ? "bg-sky-100 text-sky-700" :
                        rdv.statut === "annulé" ? "bg-rose-100 text-rose-700" :
                        "bg-cyan-100 text-cyan-700"
                      }`}>
                        {rdv.statut === "confirmé" && "✓"}
                        {rdv.statut === "en attente" && "⏳"}
                        {rdv.statut === "terminé" && "✔️"}
                        {rdv.statut === "annulé" && "✗"}
                        {rdv.statut}
                      </span>
                     </td>

                   </tr>
                ))
              )}
            </tbody>

          </table>
        </div>

      </div>

    </div>
  );
}

export default RendezVous;