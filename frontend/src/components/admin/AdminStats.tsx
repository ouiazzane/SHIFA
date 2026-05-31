/**
 * AdminStats.tsx — ADMIN-03
 * Page Vue d'ensemble : 4 compteurs + graphiques RDV mensuels
 * APIs : GET /api/admin/stats et GET /api/admin/stats/praticiens
 */

import React, { useState, useEffect } from 'react'
import { fetchGlobalStats, fetchStatsPraticiens } from '../../services/adminService'
import type { AdminStats as AdminStatsType, StatsPraticien } from '../../types'

// ── Carte statistique ──
interface StatCardProps {
  label: string
  value: string | number
  sub: string
  color: string
}

const StatCard: React.FC<StatCardProps> = ({ label, value, sub, color }) => (
  <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
    <p className="text-sm text-slate-400 mb-2">{label}</p>
    <p className={`text-3xl font-semibold ${color} mb-1`}>{value}</p>
    <p className="text-xs text-slate-400">{sub}</p>
  </div>
)

// ── BarChart simple SVG (couleurs modifiées en cyan) ──
interface BarChartProps {
  data: { mois: string; count: number }[]
}

const BarChart: React.FC<BarChartProps> = ({ data }) => {
  if (!data.length) return <div className="text-center text-sm text-slate-300 py-8">Aucune donnée</div>
  const max = Math.max(...data.map(d => d.count), 1)
  const height = 120

  return (
    <div className="flex items-end gap-2 h-36 mt-4">
      {data.slice(-6).map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <span className="text-xs text-slate-400">{d.count}</span>
          <div
            className="w-full rounded-t-lg bg-cyan-200 hover:bg-cyan-300 transition-all cursor-default"
            style={{ height: `${Math.max((d.count / max) * height, 6)}px` }}
            title={`${d.mois} : ${d.count} RDV`}
          />
          <span className="text-xs text-slate-400 truncate w-full text-center">{d.mois}</span>
        </div>
      ))}
    </div>
  )
}

// ── Skeleton ──
const StatsSkeleton: React.FC = () => (
  <div>
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {[1, 2, 3, 4].map(i => (
        <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 animate-pulse">
          <div className="h-3 w-24 bg-slate-100 rounded mb-3" />
          <div className="h-8 w-16 bg-slate-100 rounded mb-2" />
          <div className="h-3 w-20 bg-slate-100 rounded" />
        </div>
      ))}
    </div>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      {[1, 2].map(i => (
        <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 animate-pulse">
          <div className="h-4 w-32 bg-slate-100 rounded mb-2" />
          <div className="h-3 w-48 bg-slate-100 rounded mb-6" />
          <div className="h-36 bg-slate-50 rounded-xl" />
        </div>
      ))}
    </div>
  </div>
)

// ── Composant principal ──
const AdminStats: React.FC = () => {
  const [stats, setStats] = useState<AdminStatsType | null>(null)
  const [praticiensStats, setPraticiensStats] = useState<StatsPraticien[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const load = async (): Promise<void> => {
      setLoading(true)
      try {
        // Appeler les deux APIs en parallèle
        const [globalStats, praticiensData] = await Promise.all([
          fetchGlobalStats(30),
          fetchStatsPraticiens(30)
        ])
        
        // Calculer le nombre de praticiens depuis les stats
        const totalPraticiens = praticiensData.length
        
        // Calculer les RDV en attente (si pas dispo depuis l'API)
        const enAttente = globalStats.totalRdv - globalStats.confirmes - globalStats.annules
        
        setStats({
          ...globalStats,
          totalPatients: 0, // À implémenter avec une autre API
          totalPraticiens,
          enAttente
        })
        setPraticiensStats(praticiensData)
      } catch (err) {
        setError((err as Error).message)
      } finally {
        setLoading(false)
      }
    }
    void load()
  }, [])

  if (loading) return <StatsSkeleton />

  if (error) return (
    <div className="bg-red-50 border border-red-100 rounded-2xl p-5 text-sm text-red-600">
      ⚠️ {error}
    </div>
  )

  if (!stats) return null

  return (
    <div>
      {/* Compteurs - couleur modifiée en cyan pour "Rendez-vous" */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          label="Rendez-vous"
          value={stats.totalRdv}
          sub="30 derniers jours"
          color="text-cyan-500"
        />
        <StatCard
          label="Patients"
          value={stats.totalPatients || '—'}
          sub="Total actifs"
          color="text-emerald-500"
        />
        <StatCard
          label="Praticiens"
          value={stats.totalPraticiens}
          sub="En activité"
          color="text-pink-500"
        />
        <StatCard
          label="Taux occupation"
          value={`${stats.tauxOccupation}%`}
          sub="Derniers 30 jours"
          color="text-slate-800"
        />
      </div>

      {/* Sous-compteurs statuts */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
          <div>
            <p className="text-xl font-semibold text-emerald-700">{stats.confirmes}</p>
            <p className="text-xs text-emerald-500">Confirmés</p>
          </div>
        </div>
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
          <div>
            <p className="text-xl font-semibold text-amber-700">{stats.enAttente}</p>
            <p className="text-xs text-amber-500">En attente</p>
          </div>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-xl p-4 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-red-400 flex-shrink-0" />
          <div>
            <p className="text-xl font-semibold text-red-600">{stats.annules}</p>
            <p className="text-xs text-red-500">Annulés</p>
          </div>
        </div>
      </div>

      {/* Graphiques - couleurs modifiées en cyan */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-slate-700">Rendez-vous mensuels</span>
          </div>
          <p className="text-xs text-slate-400 mb-2">Évolution sur les 6 derniers mois</p>
          <BarChart data={stats.rdvParMois || []} />
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-semibold text-slate-700">Performance par praticien</span>
          </div>
          <p className="text-xs text-slate-400 mb-4">Taux d'occupation des 30 derniers jours</p>
          {praticiensStats.length > 0 ? (
            <div className="space-y-3 mt-4">
              {praticiensStats.map(praticien => (
                <div key={praticien.praticienId}>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span className="font-medium">Dr. {praticien.prenom} {praticien.nom}</span>
                    <span>{praticien.tauxOccupation}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-cyan-500 transition-all duration-700"
                      style={{ width: `${praticien.tauxOccupation}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {praticien.totalRDV} RDV · {praticien.specialite}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-sm text-slate-300 py-8">Aucune donnée</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminStats;