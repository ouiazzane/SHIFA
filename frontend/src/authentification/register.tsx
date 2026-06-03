import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, Lock, User, Phone, MapPin, 
  Eye, EyeOff, AlertCircle, Baby
} from 'lucide-react';
import enfantImg from '../images/praticien.png'; // Remplacez par le chemin de votre image (ou utilisez l'URL ci-dessous)

interface FormData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  confirmPassword: string;
  telephone: string;
  adresse: string;
}

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>({
    nom: '',
    prenom: '',
    email: '',
    password: '',
    confirmPassword: '',
    telephone: '',
    adresse: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.nom || !formData.prenom || !formData.email || !formData.password || !formData.telephone) {
      setError('Veuillez remplir tous les champs obligatoires');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas');
      return false;
    }
    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Veuillez entrer une adresse email valide');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!validateForm()) return;
    setLoading(true);

    try {
      const endpoint = 'http://localhost:5000/api/auth/register/patient';
      const dataToSend = {
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        password: formData.password,
        telephone: formData.telephone,
        adresse: formData.adresse,
      };
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend),
      });
      const data = await response.json();
      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        navigate('/accueilpatient');
      } else {
        setError(data.error || 'Une erreur est survenue lors de l\'inscription');
      }
    } catch (err) {
      setError('Impossible de se connecter au serveur. Vérifiez que le backend est démarré.');
      console.error('Erreur:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-sky-50 via-cyan-50 to-white">
      {/* LEFT SIDE - IMAGE */}
      <div className="hidden md:flex w-1/2 relative">
        <img
          src={enfantImg}
          className="w-full h-full object-cover"
          alt="enfant"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/30 to-white/20" />
        <div className="absolute bottom-10 left-10 text-white">
          <h2 className="text-3xl font-bold text-cyan-50">
            Bienvenue 👶
          </h2>
          <p className="text-sm text-cyan-100">
            Inscription pour les parents
          </p>
        </div>
      </div>

      {/* RIGHT SIDE - FORM */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md 
          bg-white/60 backdrop-blur-xl 
          border border-cyan-100
          rounded-2xl 
          shadow-[0_20px_60px_-20px_rgba(34,211,238,0.25)]
          p-8">

          {/* HEADER */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 mx-auto 
              bg-cyan-100 text-cyan-600 
              rounded-full flex items-center justify-center mb-3 shadow-sm">
              <Baby className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-cyan-900">
              Créer un compte
            </h1>
            <p className="text-cyan-500 text-sm">
              Inscrivez-vous pour gérer vos rendez-vous
            </p>
          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <div className="mb-4 bg-rose-50 text-rose-600 text-sm p-3 rounded-xl flex items-start gap-2">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nom et Prénom */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-cyan-700">Nom *</label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-cyan-400" />
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2 border border-cyan-100 bg-white/70 rounded-xl focus:ring-2 focus:ring-cyan-300 outline-none text-sm"
                    placeholder="Dupont"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-cyan-700">Prénom *</label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-cyan-400" />
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    className="w-full pl-9 pr-3 py-2 border border-cyan-100 bg-white/70 rounded-xl focus:ring-2 focus:ring-cyan-300 outline-none text-sm"
                    placeholder="Jean"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-cyan-700">Email *</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-cyan-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 border border-cyan-100 bg-white/70 rounded-xl focus:ring-2 focus:ring-cyan-300 outline-none text-sm"
                  placeholder="jean.dupont@email.com"
                  required
                />
              </div>
            </div>

            {/* Téléphone */}
            <div>
              <label className="text-sm font-medium text-cyan-700">Téléphone *</label>
              <div className="relative mt-1">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-cyan-400" />
                <input
                  type="tel"
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  className="w-full pl-9 pr-3 py-2 border border-cyan-100 bg-white/70 rounded-xl focus:ring-2 focus:ring-cyan-300 outline-none text-sm"
                  placeholder="06 12 34 56 78"
                  required
                />
              </div>
            </div>

            {/* Adresse */}
            <div>
              <label className="text-sm font-medium text-cyan-700">Adresse</label>
              <div className="relative mt-1">
                <MapPin className="absolute left-3 top-3 h-4 w-4 text-cyan-400" />
                <textarea
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  rows={2}
                  className="w-full pl-9 pr-3 py-2 border border-cyan-100 bg-white/70 rounded-xl focus:ring-2 focus:ring-cyan-300 outline-none text-sm"
                  placeholder="Votre adresse complète"
                />
              </div>
            </div>

            {/* Mot de passe et confirmation */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-cyan-700">Mot de passe *</label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-cyan-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-9 pr-8 py-2 border border-cyan-100 bg-white/70 rounded-xl focus:ring-2 focus:ring-cyan-300 outline-none text-sm"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-cyan-700">Confirmer *</label>
                <div className="relative mt-1">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-cyan-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-9 pr-8 py-2 border border-cyan-100 bg-white/70 rounded-xl focus:ring-2 focus:ring-cyan-300 outline-none text-sm"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-cyan-400 hover:text-cyan-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-500 hover:to-sky-500 text-white py-2.5 rounded-xl font-semibold transition shadow-md disabled:opacity-50"
            >
              {loading ? 'Inscription...' : 'Créer mon compte'}
            </button>
          </form>

          {/* Lien connexion */}
          <p className="text-center text-sm mt-5 text-cyan-600">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-cyan-500 font-medium hover:underline">
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;