/**
 * AdminDashboard.tsx
 * Dashboard admin principal avec sidebar navigation
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminStats from './AdminStats';
import AdminUtilisateurs from './AdminUtilisateurs';
import AdminPlanning from './AdminPlanning';

type Page = 'overview' | 'users' | 'planning';

const NAV_ITEMS: { key: Page; label: string }[] = [
  { key: 'overview', label: 'Vue d\'ensemble' },
  { key: 'users', label: 'Utilisateurs' },
  { key: 'planning', label: 'Planning' },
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

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold">
            🩺
          </div>
          <span className="text-sm font-semibold text-slate-800">Cabinet Pédiatrique</span>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <a href="/" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">
            Accueil
          </a>
          <a href="/praticiens" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">
            Praticiens
          </a>
          <a href="/admin/rendez-vous" className="text-sm text-slate-500 hover:text-blue-600 transition-colors">
            Rendez-vous
          </a>
        </div>
        <div className="flex items-center gap-3">
          <button 
            type="button" 
            onClick={handleLogout}
            className="text-sm text-slate-500 hover:text-red-600 transition-all flex items-center gap-1"
          >
            Déconnexion
          </button>
          <button 
            type="button" 
            className="hidden md:block text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-1.5 rounded-full hover:from-blue-600 hover:to-blue-700 transition-all shadow-sm"
          >
            Inscription
          </button>
        </div>
      </nav>

      {/* Hero banner */}
      <div className="bg-gradient-to-r from-blue-50 via-teal-50 to-pink-50 px-6 md:px-8 py-6 md:py-8 border-b border-slate-100">
        <h1 className="text-xl md:text-2xl font-semibold text-slate-800 mb-1">Dashboard Administrateur</h1>
        <p className="text-sm text-slate-500">Vue d'ensemble et gestion du cabinet</p>
      </div>

      {/* Layout principal */}
      <div className="flex flex-col md:flex-row gap-0 max-w-full">

        {/* Sidebar - Version desktop */}
        <aside className="hidden md:block w-64 flex-shrink-0 bg-white border-r border-slate-100 min-h-[calc(100vh-130px)] p-4">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3 px-2">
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
                    ? 'bg-blue-50 text-blue-600 font-medium'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                  }
                `}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Sidebar - Version mobile (select) */}
        <div className="md:hidden p-4 bg-white border-b border-slate-100">
          <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2 block">
            Navigation
          </label>
          <select
            value={activePage}
            onChange={(e) => setActivePage(e.target.value as Page)}
            className="w-full text-sm border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:border-blue-300"
          >
            {NAV_ITEMS.map(item => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {/* Contenu principal */}
        <main className="flex-1 p-4 md:p-6 min-w-0">
          {activePage === 'overview' && <AdminStats />}
          {activePage === 'users' && <AdminUtilisateurs />}
          {activePage === 'planning' && <AdminPlanning />}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;