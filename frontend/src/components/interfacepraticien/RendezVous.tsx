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
    <div className="space-y-8">

      <div className="flex justify-between">

        <h1 className="text-3xl font-bold">

          Mes Rendez-vous

        </h1>

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(
              e.target.value
            )
          }
          className="border border-gray-200 rounded-2xl px-5 py-3"
        />

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8">

        <table className="w-full">

          <thead>

            <tr>

              <th>Patient</th>
              <th>Téléphone</th>
              <th>Date</th>
              <th>Heure</th>
              <th>Motif</th>
              <th>Statut</th>

            </tr>

          </thead>

          <tbody>

            {rdvs.map((rdv) => (

              <tr
                key={rdv._id}
                className="border-b"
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

                  <span className="bg-cyan-100 text-cyan-700 px-4 py-1 rounded-full text-sm">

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