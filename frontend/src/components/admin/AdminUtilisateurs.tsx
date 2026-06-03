/**
 * AdminUtilisateurs.tsx
 * Page Admin — Gestion des utilisateurs (patients et praticiens)
 * ADMIN-01 : Gestion utilisateurs
 * Design : Tailwind — charte pédiatrie bleu pastel / blanc
 */

import React, { useState, useMemo, useCallback } from 'react';
import { 
  Users, Search, Plus, Edit, X, Check,
  Mail, Phone, MapPin, Stethoscope, IdCard, FileText,
  Baby, UserCog, Eye, EyeOff, AlertCircle, Trash2
} from 'lucide-react';
import type { Personne } from '../../types';
import { fetchUsers, createPatient, createPraticien, updateUser, deleteUser } from '../../services/adminService';

type UserRole = 'patient' | 'praticien';
type ModalMode = 'create' | 'edit' | null;

interface UserFormData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  telephone: string;
  role?: 'patient' | 'praticien';
  adresse?: string;
  specialite?: string;
  numeroOrdre?: string;
  bio?: string;
  anneesExperience?: number;
}

// ✅ SkeletonLoader déplacé EN DEHORS du composant
const SkeletonLoader: React.FC = () => (
  <div className="space-y-3">
    {[1, 2, 3, 4].map(i => (
      <div key={i} className="bg-white rounded-xl border border-slate-100 p-4 animate-pulse">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-slate-100 rounded-full" />
          <div className="flex-1">
            <div className="h-4 w-32 bg-slate-100 rounded mb-2" />
            <div className="h-3 w-48 bg-slate-100 rounded" />
          </div>
          <div className="w-16 h-8 bg-slate-100 rounded" />
        </div>
      </div>
    ))}
  </div>
);

const AdminUtilisateurs: React.FC = () => {
  const [activeTab, setActiveTab] = useState<UserRole>('patient');
  const [users, setUsers] = useState<Personne[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedUser, setSelectedUser] = useState<Personne | null>(null);
  const [formData, setFormData] = useState<UserFormData>({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    telephone: '',
    role: 'patient',
    adresse: '',
    specialite: '',
    numeroOrdre: '',
    bio: '',
    anneesExperience: 0,
  });
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Fonction de chargement des utilisateurs
  const loadUsers = useCallback(async (tab: UserRole) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers(tab);
      setUsers(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement';
      setError(errorMessage);
    } finally {
      setLoading(false); 
    }
  }, []);

  // Chargement initial avec cleanup
  React.useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUsers(activeTab);
        if (!ignore) {
          setUsers(data);
        }
      } catch (err) {
        if (!ignore) {
          const errorMessage = err instanceof Error ? err.message : 'Erreur lors du chargement';
          setError(errorMessage);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [activeTab]);

  // Changement d'onglet
  const handleTabChange = async (tab: UserRole) => {
    setActiveTab(tab);
    await loadUsers(tab);
  };

  // Filtrer les utilisateurs
  const filteredUsers = useMemo(() => {
    if (!searchTerm) return users;
    const term = searchTerm.toLowerCase();
    return users.filter(user => 
      user.nom?.toLowerCase().includes(term) ||
      user.prenom?.toLowerCase().includes(term) ||
      user.email?.toLowerCase().includes(term)
    );
  }, [users, searchTerm]);

  // Ouvrir modal de création
  const openCreateModal = () => {
    setModalMode('create');
    setSelectedUser(null);
    setFormData({
      nom: '',
      prenom: '',
      email: '',
      password: '',
      telephone: '',
      role: activeTab,
      adresse: '',
      specialite: '',
      numeroOrdre: '',
      bio: '',
      anneesExperience: 0,
    });
    setModalOpen(true);
  };

  // Ouvrir modal d'édition
  const openEditModal = (user: Personne) => {
    setModalMode('edit');
    setSelectedUser(user);
    setFormData({
      nom: user.nom || '',
      prenom: user.prenom || '',
      email: user.email || '',
      password: '',
      telephone: user.telephone || '',
      role: (user as any).role || 'patient',
      adresse: (user as any).adresse || '',
      specialite: (user as any).specialite || '',
      numeroOrdre: (user as any).numeroOrdre || '',
      bio: (user as any).bio || '',
      anneesExperience: (user as any).anneesExperience || 0,
    });
    setModalOpen(true);
  };

  // Gérer les changements de formulaire
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Gestion du changement de rôle avec confirmation
  const handleRoleChange = (newRole: string) => {
    if (modalMode === 'edit' && selectedUser && selectedUser.role !== newRole) {
      const confirm = window.confirm(
        `⚠️ Attention : Vous allez changer le rôle de ${selectedUser.prenom} ${selectedUser.nom}\n\n` +
        `De "${selectedUser.role}" vers "${newRole}".\n\n` +
        `Cela modifiera ses droits d'accès dans l'application.\n\n` +
        `Continuer ?`
      );
      if (confirm) {
        setFormData(prev => ({ ...prev, role: newRole as 'patient' | 'praticien' }));
      }
    } else {
      setFormData(prev => ({ ...prev, role: newRole as 'patient' | 'praticien' }));
    }
  };

  // Supprimer un utilisateur
  const handleDelete = async (user: Personne) => {
    if (window.confirm(`Supprimer ${user.prenom} ${user.nom} ?`)) {
      try {
        await deleteUser(user._id);
        setSuccessMsg(`${user.prenom} ${user.nom} a été supprimé`);
        await loadUsers(activeTab);
        setTimeout(() => setSuccessMsg(null), 3000);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erreur lors de la suppression';
        setError(errorMessage);
        setTimeout(() => setError(null), 3000);
      }
    }
  };

  // Soumettre le formulaire
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (modalMode === 'create') {
        if (formData.role === 'patient') {
          await createPatient({
            nom: formData.nom,
            prenom: formData.prenom,
            email: formData.email,
            password: formData.password,
            telephone: formData.telephone,
            adresse: formData.adresse,
          } as any);
          setSuccessMsg('Patient créé avec succès');
        } else {
          await createPraticien({
            nom: formData.nom,
            prenom: formData.prenom,
            email: formData.email,
            password: formData.password,
            telephone: formData.telephone,
            specialite: formData.specialite || '',
            numeroOrdre: formData.numeroOrdre,
            bio: formData.bio,
            anneesExperience: formData.anneesExperience,
          } as any);
          setSuccessMsg('Praticien créé avec succès');
        }
      } else if (modalMode === 'edit' && selectedUser) {
        const updateData: any = {
          nom: formData.nom,
          prenom: formData.prenom,
          email: formData.email,
          telephone: formData.telephone,
          role: formData.role,
        };
        
        // Ajouter les champs spécifiques selon le rôle
        if (formData.role === 'patient') {
          updateData.adresse = formData.adresse;
          // Nettoyer les champs praticien
          updateData.specialite = null;
          updateData.numeroOrdre = null;
          updateData.bio = null;
          updateData.anneesExperience = null;
        } else if (formData.role === 'praticien') {
          updateData.specialite = formData.specialite;
          updateData.numeroOrdre = formData.numeroOrdre;
          updateData.bio = formData.bio;
          updateData.anneesExperience = formData.anneesExperience;
          // Nettoyer l'adresse
          updateData.adresse = null;
        }
        
        if (formData.password) {
          updateData.password = formData.password;
        }
        
        await updateUser(selectedUser._id, updateData);
        setSuccessMsg('Utilisateur modifié avec succès');
      }

      setModalOpen(false);
      await loadUsers(activeTab);
      
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'enregistrement';
      setError(errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-500" />
            Gestion des utilisateurs
          </h1>
          <p className="text-sm text-slate-400 mt-0.5">
            {filteredUsers.length} utilisateur{filteredUsers.length !== 1 ? 's' : ''} au total
          </p>
        </div>
        {/* BOUTON AJOUTER MODIFIÉ EN CYAN */}
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl transition shadow-sm text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Ajouter un {activeTab === 'patient' ? 'patient' : 'praticien'}
        </button>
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

      {/* Tabs */}
      <div className="flex gap-2 mb-5 border-b border-slate-100">
        <button
          onClick={() => handleTabChange('patient')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-t-lg transition-all text-sm font-medium ${
            activeTab === 'patient'
              ? 'bg-white text-blue-600 border-b-2 border-blue-500'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Baby className="h-4 w-4" />
          Patients
        </button>
        <button
          onClick={() => handleTabChange('praticien')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-t-lg transition-all text-sm font-medium ${
            activeTab === 'praticien'
              ? 'bg-white text-blue-600 border-b-2 border-blue-500'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Stethoscope className="h-4 w-4" />
          Praticiens
        </button>
      </div>

      {/* Barre de recherche */}
      <div className="mb-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Rechercher un ${activeTab === 'patient' ? 'patient' : 'praticien'}...`}
            className="w-full text-sm border border-slate-200 rounded-xl pl-9 pr-4 py-2.5 focus:outline-none focus:border-blue-300 focus:ring-2 focus:ring-blue-50 text-slate-700 placeholder-slate-300"
          />
        </div>
      </div>

      {/* Liste des utilisateurs */}
      {loading ? (
        <SkeletonLoader />
      ) : filteredUsers.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <div className="text-5xl mb-3">👥</div>
          <p className="text-sm text-slate-400">
            Aucun {activeTab === 'patient' ? 'patient' : 'praticien'} trouvé
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
          {/* En-têtes tableau */}
          <div className="grid grid-cols-12 gap-3 px-5 py-3 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wide">
            <div className="col-span-3">Nom complet</div>
            <div className="col-span-2">Email</div>
            <div className="col-span-2">Téléphone</div>
            <div className="col-span-2">Rôle</div>
            <div className="col-span-2">
              {activeTab === 'praticien' ? 'Spécialité' : 'Adresse'}
            </div>
            <div className="col-span-1 text-right">Actions</div>
          </div>

          {/* Lignes */}
          <div className="divide-y divide-slate-50">
            {filteredUsers.map(user => (
              <div
                key={user._id}
                className="grid grid-cols-12 gap-3 px-5 py-3.5 items-center hover:bg-blue-50/30 transition-all"
              >
                <div className="col-span-3 flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-medium ${
                    user.role === 'patient' 
                      ? 'bg-gradient-to-r from-blue-400 to-blue-500'
                      : 'bg-gradient-to-r from-teal-400 to-teal-500'
                  }`}>
                    {user.prenom?.[0]}{user.nom?.[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      {user.prenom} {user.nom}
                    </p>
                  </div>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-500">{user.telephone || '—'}</p>
                </div>
                <div className="col-span-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    user.role === 'patient' 
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-teal-100 text-teal-700'
                  }`}>
                    {user.role === 'patient' ? 'Patient' : 'Praticien'}
                  </span>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-500 truncate">
                    {user.role === 'praticien' ? (user as any).specialite : (user as any).adresse || '—'}
                  </p>
                </div>
                <div className="col-span-1 flex justify-end gap-2">
                  {/* BOUTON MODIFIER MODIFIÉ EN CYAN */}
                  <button
                    onClick={() => openEditModal(user)}
                    className="p-1.5 text-slate-400 hover:text-cyan-600 transition rounded-lg hover:bg-cyan-50"
                    title="Modifier"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(user)}
                    className="p-1.5 text-slate-400 hover:text-red-500 transition rounded-lg hover:bg-red-50"
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 border-t border-slate-100 bg-slate-50">
            <p className="text-xs text-slate-400">
              {filteredUsers.length} résultat{filteredUsers.length !== 1 ? 's' : ''}
              {searchTerm && ` pour "${searchTerm}"`}
            </p>
          </div>
        </div>
      )}

      {/* Modal Création/Édition */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between p-5 border-b border-slate-100 sticky top-0 bg-white">
              <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                <UserCog className="h-4 w-4 text-blue-500" />
                {modalMode === 'create' 
                  ? `Ajouter un ${formData.role === 'patient' ? 'patient' : 'praticien'}`
                  : `Modifier ${selectedUser?.prenom} ${selectedUser?.nom}`
                }
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-300"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-300"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Email *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-300"
                    required
                  />
                </div>
              </div>

              {/* Sélection du rôle */}
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Rôle *
                </label>
                <select
                  name="role"
                  value={formData.role || 'patient'}
                  onChange={(e) => handleRoleChange(e.target.value)}
                  className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-300"
                  required
                >
                  <option value="patient">👶 Patient</option>
                  <option value="praticien">👨‍⚕️ Praticien</option>
                </select>
                {modalMode === 'edit' && (
                  <p className="text-xs text-amber-600 mt-1">
                    ⚠️ Changer le rôle modifie les droits d'accès de l'utilisateur
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Mot de passe {modalMode === 'edit' && '(laisser vide pour ne pas modifier)'}
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    {showPassword ? <EyeOff className="h-4 w-4 text-slate-400" /> : <Eye className="h-4 w-4 text-slate-400" />}
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-300"
                    required={modalMode === 'create'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Téléphone *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleInputChange}
                    className="w-full text-sm border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-300"
                    required
                  />
                </div>
              </div>

              {/* Champs spécifiques selon le rôle */}
              {formData.role === 'patient' ? (
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Adresse</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                    <textarea
                      name="adresse"
                      value={formData.adresse}
                      onChange={handleInputChange}
                      rows={2}
                      className="w-full text-sm border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-300"
                      placeholder="Adresse complète"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Spécialité *</label>
                    <div className="relative">
                      <Stethoscope className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        name="specialite"
                        value={formData.specialite}
                        onChange={handleInputChange}
                        className="w-full text-sm border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-300"
                        required={formData.role === 'praticien'}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Numéro d'ordre</label>
                    <div className="relative">
                      <IdCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        name="numeroOrdre"
                        value={formData.numeroOrdre}
                        onChange={handleInputChange}
                        className="w-full text-sm border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-300"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Années d'expérience</label>
                    <input
                      type="number"
                      name="anneesExperience"
                      value={formData.anneesExperience}
                      onChange={handleInputChange}
                      className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-300"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Bio</label>
                    <div className="relative">
                      <FileText className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full text-sm border border-slate-200 rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-blue-300"
                        placeholder="Présentation du praticien..."
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Actions modal */}
              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="flex-1 text-sm font-medium text-slate-600 bg-slate-100 py-2.5 rounded-xl hover:bg-slate-200 transition"
                >
                  Annuler
                </button>
                {/* BOUTON CRÉER/MODIFIER MODIFIÉ EN CYAN */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 text-sm font-medium text-white bg-cyan-500 hover:bg-cyan-600 py-2.5 rounded-xl transition disabled:opacity-50"
                >
                  {submitting ? 'Enregistrement...' : (modalMode === 'create' ? 'Créer' : 'Modifier')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUtilisateurs;