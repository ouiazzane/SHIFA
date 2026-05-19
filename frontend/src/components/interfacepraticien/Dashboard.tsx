import { useEffect, useState } from "react";

import { getStats } from "../../services/praticien.service";

import StatsCard from "./StatsCard";

function Dashboard() {

  const [stats, setStats] =
    useState<any>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {

    try {

      const data = await getStats();

      setStats(data);

    } catch (err) {
      console.log(err);
    }
  };

  if (!stats) {
    return (
      <div className="text-center py-20 text-gray-500">
        Chargement...
      </div>
    );
  }

  return (
    <div className="space-y-10">

      {/* ================= STATS ================= */}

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
          value={stats.totalPatientsUniques}
        />

        <StatsCard
          title="Occupation"
          value={`${stats.tauxOccupation}%`}
        />

      </div>

      {/* ================= TABLE ================= */}

      <div className="bg-white rounded-3xl shadow-xl p-8 overflow-x-auto border border-gray-100">

        <div className="flex items-center justify-between mb-8">

          <h2 className="text-2xl font-bold text-slate-800">
            Rendez-vous du Jour
          </h2>

        </div>

        <table className="w-full">

          <thead>

            <tr className="border-b border-gray-200">

              <th className="text-left py-4">
                Patient
              </th>

              <th className="text-left py-4">
                Téléphone
              </th>

              <th className="text-left py-4">
                Heure
              </th>

              <th className="text-left py-4">
                Motif
              </th>

              <th className="text-left py-4">
                Statut
              </th>

            </tr>

          </thead>

          <tbody>

            {stats.rdvDuJour.map(
              (rdv: any) => (

                <tr
                  key={rdv._id}
                  className="border-b hover:bg-slate-50 transition"
                >

                  <td className="py-4">
                    {rdv.patientId?.nom}{" "}
                    {rdv.patientId?.prenom}
                  </td>

                  <td className="py-4">
                    {rdv.patientId?.telephone}
                  </td>

                  <td className="py-4">
                    {rdv.heure}
                  </td>

                  <td className="py-4">
                    {rdv.motif}
                  </td>

                  <td className="py-4">

                    <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-medium">

                      {rdv.statut}

                    </span>

                  </td>

                </tr>
              )
            )}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default Dashboard;