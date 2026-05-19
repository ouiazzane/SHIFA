import {
  useEffect,
  useState,
} from "react";

import { getPlanning } from "../../services/praticien.service";

function RendezVous() {

  const [rdvs, setRdvs] =
    useState<any[]>([]);

  const [date, setDate] =
    useState("");

  useEffect(() => {
    fetchPlanning();
  }, [date]);

  const fetchPlanning = async () => {

    try {

      const data =
        await getPlanning(date);

      setRdvs(data);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-8">

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Mes Rendez-vous
          </h1>

          <p className="text-gray-500 mt-1">
            Liste des consultations programmées
          </p>

        </div>

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
          className="border border-gray-200 rounded-2xl px-5 py-3 shadow-sm"
        />

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 overflow-x-auto border border-gray-100">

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
                Date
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

            {rdvs.map((rdv) => (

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
                  {new Date(
                    rdv.date
                  ).toLocaleDateString()}
                </td>

                <td className="py-4">
                  {rdv.heure}
                </td>

                <td className="py-4">
                  {rdv.motif}
                </td>

                <td className="py-4">

                  <span className="bg-cyan-100 text-cyan-700 px-4 py-1 rounded-full text-sm font-medium">

                    {rdv.statut}

                  </span>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default RendezVous;