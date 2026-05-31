/**
 * AdminDashboard.tsx
 * Dashboard admin principal avec sidebar navigation
 * Style header inspiré de l'interface praticien
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartPulse } from 'lucide-react';
import AdminStats from './AdminStats';
import AdminUtilisateurs from './AdminUtilisateurs';
import AdminPlanning from './AdminPlanning';
import AdminNotifications from './AdminNotifications'

type Page = 'overview' | 'users' | 'planning' | 'notifications';

const NAV_ITEMS: { key: Page; label: string }[] = [
  { key: 'overview', label: 'Vue d\'ensemble' },
  { key: 'users', label: 'Utilisateurs' },
  { key: 'planning', label: 'Planning' },
  { key: 'notifications', label: 'Notifications' },
];

const AdminDashboard: React.FC = () => {
  const [activePage, setActivePage] = useState<Page>('overview');
  const navigate = useNavigate();

  // Fonction de déconnexion
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Fonction pour changer de page dans le dashboard
  const handleNavigateTo = (page: Page) => {
    setActivePage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-blue-50">

      {/* ================= HEADER ================= */}
      <header className="w-full border-b border-gray-200 bg-white/70 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* ================= LOGO ================= */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-100 flex items-center justify-center shadow-sm">
              <HeartPulse className="text-cyan-600 w-5 h-5" />
            </div>
            <div>
              <h1 className="text-gray-800 font-semibold text-lg">
                Administration
              </h1>
              <p className="text-xs text-gray-500">
                Gestion du cabinet pédiatrique
              </p>
            </div>
          </div>

          {/* ================= NAVIGATION ================= */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a
              href="/"
              className="text-gray-600 hover:text-cyan-500 transition"
            >
              Accueil
            </a>
            
            {/* Lien vers Gestion des utilisateurs (active l'onglet dans la sidebar) */}
            <button
              onClick={() => handleNavigateTo('users')}
              className="text-gray-600 hover:text-cyan-500 transition cursor-pointer"
            >
              Utilisateurs
            </button>
            
            <a
              href="/admin/rendez-vous"
              className="text-gray-600 hover:text-cyan-500 transition"
            >
              Rendez-vous
            </a>
          </nav>

          {/* ================= LOGOUT ================= */}
          <button
            onClick={handleLogout}
            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-full text-sm font-medium transition shadow-md"
          >
            Déconnexion
          </button>

        </div>
      </header>

      {/* ================= HERO BANNER ================= */}
      <div className="px-6 md:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
            Dashboard Administrateur
          </h1>
          <p className="text-gray-500">
            Vue d'ensemble et gestion complète du cabinet
          </p>
        </div>
      </div>

      {/* ================= LAYOUT PRINCIPAL ================= */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 pb-8">
        <div className="flex flex-col md:flex-row gap-6">

          {/* ================= SIDEBAR ================= */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm p-4 sticky top-24">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3 px-2">
                Navigation
              </p>
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map(item => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setActivePage(item.key)}
                    className={`
                      flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition-all w-full text-left
                      ${activePage === item.key
                        ? 'bg-cyan-50 text-cyan-600 font-medium'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                      }
                    `}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* ================= CONTENU PRINCIPAL ================= */}
          <main className="flex-1 min-w-0">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-sm p-6">
              {activePage === 'overview' && <AdminStats />}
              {activePage === 'users' && <AdminUtilisateurs />}
              {activePage === 'planning' && <AdminPlanning />}
              {activePage === 'notifications' && <AdminNotifications />}
            </div>
          </main>

        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;