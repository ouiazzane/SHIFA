import { useEffect, useState }
from "react";

import { getStats }
from "../../services/praticien.service";

import StatsCard
from "./StatsCard";

function Dashboard() {

  const [stats, setStats] =
    useState<any>(null);

  useEffect(() => {

    fetchStats();

  }, []);

  const fetchStats =
    async () => {

      try {

        const data =
          await getStats();

        setStats(data);

      } catch (err) {

        console.log(err);
      }
    };

  if (!stats) {

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-200 border-t-blue-500 mb-4"></div>
          <p className="text-blue-600 font-medium text-lg">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-pink-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

          <StatsCard
            title="RDV Aujourd'hui"
            value={stats.rdvAujourdHui}
          />

          <StatsCard
            title="RDV Semaine"
            value={stats.rdvSemaine}
          />

          <StatsCard
            title="Patients"
            value={
              stats.totalPatientsUniques
            }
          />

          <StatsCard
            title="Occupation"
            value={`${stats.tauxOccupation}%`}
          />

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-2xl shadow-lg border border-blue-100 overflow-hidden">

          <div className="bg-gradient-to-r from-blue-50 to-pink-50 px-6 py-5 border-b border-blue-100">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <span className="text-2xl">📋</span>
              Rendez-vous du Jour
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">

              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-left">

                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Patient
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Téléphone
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Heure
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Motif
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-gray-700">
                    Statut
                  </th>

                 </tr>
              </thead>

              <tbody>
                {stats.rdvDuJour?.map(
                  (rdv: any) => (

                    <tr
                      key={rdv._id}
                      className="border-b border-blue-50 hover:bg-blue-50/30 transition-colors"
                    >

                      <td className="px-6 py-4 text-gray-800 font-medium">
                        {rdv.patientId?.nom}{" "}
                        {rdv.patientId?.prenom}
                       </td>

                      <td className="px-6 py-4 text-gray-600">
                        {rdv.patientId?.telephone}
                       </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1">
                          <span className="text-blue-400">🕒</span>
                          <span className="text-gray-700 font-medium">{rdv.heure}</span>
                        </span>
                       </td>

                      <td className="px-6 py-4">
                        <span className="inline-block px-2 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm">
                          {rdv.motif}
                        </span>
                       </td>

                      <td className="px-6 py-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          rdv.statut === "confirmé" ? "bg-green-100 text-green-700" :
                          rdv.statut === "en attente" ? "bg-amber-100 text-amber-700" :
                          rdv.statut === "terminé" ? "bg-blue-100 text-blue-700" :
                          "bg-gray-100 text-gray-700"
                        }`}>
                          {rdv.statut}
                        </span>
                       </td>

                     </tr>
                  )
                )}

                {(!stats.rdvDuJour || stats.rdvDuJour.length === 0) && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-4xl">📅</span>
                        <p>Aucun rendez-vous pour aujourd'hui</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>

            </table>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;