/**
 * AdminPlanning.tsx
 * Page Admin — Définition des horaires du cabinet
 * ADMIN-02 : Définir les horaires du cabinet pour créer des créneaux cohérents
 */

import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Save, AlertCircle, Check, Settings } from 'lucide-react';
import API from '../../api/axios';

interface HorairesCabinet {
  joursOuverts: string[];
  heureDebut: string;
  heureFin: string;
  dureeCreneauMinutes: number;
}

const JOURS_SEMAINE = [
  'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'
];

const AdminPlanning: React.FC = () => {
  const [horaires, setHoraires] = useState<HorairesCabinet>({
    joursOuverts: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'],
    heureDebut: '08:00',
    heureFin: '18:00',
    dureeCreneauMinutes: 30
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Charger les horaires existants
  useEffect(() => {
    const fetchHoraires = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const response = await API.get('/admin/horaires', {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (response.data) {
          setHoraires(response.data);
        }
      } catch {
        // Pas d'horaires existants, utiliser les valeurs par défaut
        console.log('Aucun horaire existant, utilisation des valeurs par défaut');
      } finally {
        setLoading(false);
      }
    };
    fetchHoraires();
  }, []);

  // Basculer un jour ouvert/fermé
  const toggleJour = (jour: string) => {
    setHoraires(prev => {
      if (prev.joursOuverts.includes(jour)) {
        return { ...prev, joursOuverts: prev.joursOuverts.filter(j => j !== jour) };
      } else {
        return { ...prev, joursOuverts: [...prev.joursOuverts, jour] };
      }
    });
  };

  // Sauvegarder les horaires
  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSuccessMsg(null);

    try {
      const token = localStorage.getItem('token');
      await API.post('/admin/horaires', horaires, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccessMsg('Horaires du cabinet enregistrés avec succès');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (error: any) {
      const message = error.response?.data?.message || 'Erreur lors de l\'enregistrement';
      setError(message);
      setTimeout(() => setError(null), 3000);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-slate-100 p-8 animate-pulse">
          <div className="h-8 w-64 bg-slate-100 rounded mb-6" />
          <div className="space-y-4">
            <div className="h-20 bg-slate-100 rounded" />
            <div className="h-20 bg-slate-100 rounded" />
            <div className="h-20 bg-slate-100 rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header - icône modifiée en cyan */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <Settings className="h-5 w-5 text-cyan-500" />
          Horaires du cabinet
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Définissez les jours et horaires d'ouverture du cabinet
        </p>
      </div>

      {/* Message succès */}
      {successMsg && (
        <div className="mb-4 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 text-sm text-emerald-700 flex items-center gap-2">
          <Check className="h-4 w-4" />
          {successMsg}
        </div>
      )}

      {/* Message erreur */}
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      {/* Formulaire */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {/* Jours d'ouverture - icône et bouton jours modifiés en cyan */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="h-5 w-5 text-cyan-500" />
            <h2 className="text-md font-semibold text-slate-700">Jours d'ouverture</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {JOURS_SEMAINE.map(jour => (
              <button
                key={jour}
                type="button"
                onClick={() => toggleJour(jour)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
                  horaires.joursOuverts.includes(jour)
                    ? 'bg-cyan-500 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {jour}
              </button>
            ))}
          </div>
        </div>

        {/* Horaires - icône modifiée en cyan */}
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-cyan-500" />
            <h2 className="text-md font-semibold text-slate-700">Horaires d'ouverture</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Heure de début
              </label>
              <input
                type="time"
                value={horaires.heureDebut}
                onChange={(e) => setHoraires(prev => ({ ...prev, heureDebut: e.target.value }))}
                className="w-full text-sm border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-50"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                Heure de fin
              </label>
              <input
                type="time"
                value={horaires.heureFin}
                onChange={(e) => setHoraires(prev => ({ ...prev, heureFin: e.target.value }))}
                className="w-full text-sm border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-50"
              />
            </div>
          </div>
        </div>

        {/* Durée des créneaux - icône modifiée en cyan */}
        <div className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-5 w-5 text-cyan-500" />
            <h2 className="text-md font-semibold text-slate-700">Durée des créneaux</h2>
          </div>
          <div className="max-w-xs">
            <select
              value={horaires.dureeCreneauMinutes}
              onChange={(e) => setHoraires(prev => ({ ...prev, dureeCreneauMinutes: parseInt(e.target.value) }))}
              className="w-full text-sm border border-slate-200 rounded-lg px-4 py-2.5 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-50"
            >
              <option value={15}>15 minutes</option>
              <option value={20}>20 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={45}>45 minutes</option>
              <option value={60}>1 heure</option>
            </select>
            <p className="text-xs text-slate-400 mt-2">
              Cette durée déterminera la taille des créneaux disponibles pour les rendez-vous
            </p>
          </div>
        </div>

        {/* Récapitulatif */}
        <div className="bg-slate-50 px-6 py-4 border-t border-slate-100">
          <div className="text-sm text-slate-600">
            <span className="font-medium">Récapitulatif :</span>
            <span className="ml-2">
              Cabinet ouvert le{' '}
              {horaires.joursOuverts.map((jour, index) => (
                <span key={jour}>
                  {jour}
                  {index < horaires.joursOuverts.length - 2 ? ', ' : ''}
                  {index === horaires.joursOuverts.length - 2 ? ' et ' : ''}
                </span>
              ))}
            </span>
            <span className="ml-1">
              de {horaires.heureDebut} à {horaires.heureFin}, 
              créneaux de {horaires.dureeCreneauMinutes} minutes
            </span>
          </div>
        </div>

        {/* Bouton sauvegarder - modifié en cyan */}
        <div className="px-6 py-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl transition shadow-sm text-sm font-medium disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Enregistrement...' : 'Enregistrer les horaires'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPlanning;