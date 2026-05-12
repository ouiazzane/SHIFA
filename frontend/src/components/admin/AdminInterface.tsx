import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Home, Users, Calendar, Settings, Menu, X,
  Stethoscope, LayoutDashboard
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar supérieure */}
      <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo et menu mobile */}
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition"
              >
                <Menu className="h-6 w-6" />
              </button>
              <div className="flex items-center space-x-2 ml-2 lg:ml-0">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-1.5">
                  <Stethoscope className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-xl text-gray-800">Cabinet Pédiatrique</span>
              </div>
            </div>

            {/* Navigation desktop */}
            <div className="hidden md:flex items-center space-x-1">
              <Link to="/" className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition font-medium">
                Accueil
              </Link>
              <Link to="/praticiens" className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition font-medium">
                Praticiens
              </Link>
              <Link to="/admin/rendez-vous" className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition font-medium">
                Rendez-vous
              </Link>
              <Link to="/login" className="px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition font-medium">
                Connexion
              </Link>
              <Link to="/register" className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition shadow-sm">
                Inscription
              </Link>
            </div>

            {/* Espace pour les icônes (optionnel) */}
            <div className="flex items-center space-x-2">
              <div className="hidden md:flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  A
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation mobile (dropdown) */}
        <div className="md:hidden border-t border-gray-100 px-4 py-2 bg-white">
          <div className="flex flex-wrap gap-2">
            <Link to="/" className="px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
              Accueil
            </Link>
            <Link to="/praticiens" className="px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
              Praticiens
            </Link>
            <Link to="/admin/rendez-vous" className="px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
              Rendez-vous
            </Link>
            <Link to="/login" className="px-3 py-1.5 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition">
              Connexion
            </Link>
            <Link to="/register" className="px-3 py-1.5 text-sm bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg">
              Inscription
            </Link>
          </div>
        </div>
      </nav>

      {/* Sidebar mobile (overlay) */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setSidebarOpen(false)}></div>
          <div className="fixed inset-y-0 left-0 w-72 bg-gradient-to-b from-blue-800 to-blue-900 shadow-xl transform transition-transform duration-300 ease-in-out">
            <div className="flex items-center justify-between p-6 border-b border-blue-700">
              <div className="flex items-center space-x-3">
                <div className="bg-white rounded-full p-2">
                  <LayoutDashboard className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-white font-bold text-lg">Menu Admin</h1>
                  <p className="text-blue-300 text-xs">Dashboard</p>
                </div>
              </div>
              <button onClick={() => setSidebarOpen(false)} className="text-white hover:text-blue-200">
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="p-4 space-y-2">
              <Link to="/admin/dashboard" className="flex items-center space-x-3 px-4 py-3 bg-blue-700 text-white rounded-lg transition">
                <Home className="h-5 w-5" />
                <span>Vue d'ensemble</span>
              </Link>
              <Link to="/admin/utilisateurs" className="flex items-center space-x-3 px-4 py-3 text-blue-100 hover:bg-blue-700 rounded-lg transition">
                <Users className="h-5 w-5" />
                <span>Utilisateurs</span>
              </Link>
              <Link to="/admin/planning" className="flex items-center space-x-3 px-4 py-3 text-blue-100 hover:bg-blue-700 rounded-lg transition">
                <Calendar className="h-5 w-5" />
                <span>Planning</span>
              </Link>
              <Link to="/admin/parametres" className="flex items-center space-x-3 px-4 py-3 text-blue-100 hover:bg-blue-700 rounded-lg transition">
                <Settings className="h-5 w-5" />
                <span>Paramètres</span>
              </Link>
            </nav>
          </div>
        </div>
      )}

      {/* Layout principal avec sidebar gauche fixe (desktop) */}
      <div className="flex">
        {/* Sidebar gauche (desktop) */}
        <aside className="hidden lg:block w-72 bg-gradient-to-b from-blue-800 to-blue-900 min-h-screen sticky top-16 shadow-lg">
          <div className="p-4 mt-4">
            <nav className="space-y-2">
              <Link to="/admin/dashboard" className="flex items-center space-x-3 px-4 py-3 bg-blue-700 text-white rounded-xl transition">
                <Home className="h-5 w-5" />
                <span className="font-medium">Vue d'ensemble</span>
              </Link>
              <Link to="/admin/utilisateurs" className="flex items-center space-x-3 px-4 py-3 text-blue-100 hover:bg-blue-700 rounded-xl transition">
                <Users className="h-5 w-5" />
                <span className="font-medium">Utilisateurs</span>
              </Link>
              <Link to="/admin/planning" className="flex items-center space-x-3 px-4 py-3 text-blue-100 hover:bg-blue-700 rounded-xl transition">
                <Calendar className="h-5 w-5" />
                <span className="font-medium">Planning</span>
              </Link>
              <Link to="/admin/parametres" className="flex items-center space-x-3 px-4 py-3 text-blue-100 hover:bg-blue-700 rounded-xl transition">
                <Settings className="h-5 w-5" />
                <span className="font-medium">Paramètres</span>
              </Link>
            </nav>
          </div>
        </aside>

        {/* Contenu central (vide) */}
        <main className="flex-1 p-6 lg:p-8">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm min-h-[calc(100vh-200px)] flex items-center justify-center">
            <div className="text-center">
              <div className="bg-blue-50 rounded-full p-4 inline-flex mb-4">
                <LayoutDashboard className="h-12 w-12 text-blue-500" />
              </div>
              <h3 className="text-lg font-medium text-gray-700 mb-2">Dashboard Administrateur</h3>
              <p className="text-gray-400">Sélectionnez une option dans le menu de gauche</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;