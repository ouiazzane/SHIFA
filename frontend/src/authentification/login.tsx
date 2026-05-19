import { useState } from "react";
import {
  Link,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  loginUser,
  saveAuthData,
} from "../../src/services/authService";

import praticienImg from "../images/praticien.png";
/* =========================================================
   PROTECTED ROUTE
========================================================= */

interface ProtectedRouteProps {
  children: React.ReactNode;
  role?: string;
}

export const ProtectedRoute = ({
  children,
  role,
}: ProtectedRouteProps) => {
  const token =
    localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
};

/* =========================================================
   LOGIN PAGE
========================================================= */

export default function LoginPage() {
  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      email: "",
      password: "",
    });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleLogin = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();
console.log("🔵 FRONTEND LOGIN DATA:");
console.log("email:", formData.email);
console.log("password raw:", formData.password);
console.log("password length:", formData.password.length);
console.log("password chars:", [...formData.password]);
    try {
      setLoading(true);
      setError("");

      const data =
        await loginUser(formData);

      saveAuthData(
        data.token,
        data.user
      );

      switch (data.user.role) {
        case "admin":
          navigate("/admin/admininterface");
          break;
        case "praticien":
          navigate("/praticien/dashboard");
          break;
        case "patient":
          navigate("/accueilpatient");
          break;
        case "parent":
          navigate("/parent");
          break;
        default:
          navigate("/");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
          "Erreur de connexion"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen flex bg-gradient-to-br from-sky-50 via-cyan-50 to-white">

    {/* LEFT SIDE */}
    <div className="hidden md:flex w-1/2 relative">
      <img
  src={praticienImg}
  className="w-full h-full object-cover"
  alt="praticien"
/>

      <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/30 to-white/20" />

      <div className="absolute bottom-10 left-10 text-white">
        <h2 className="text-3xl font-bold text-cyan-50">
          Bienvenue 👨‍⚕️
        </h2>
        <p className="text-sm text-cyan-100">
          Gestion médicale intelligente
        </p>
      </div>
    </div>

    {/* RIGHT SIDE */}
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
            ➜
          </div>

          <h1 className="text-2xl font-bold text-cyan-900">
            Connexion
          </h1>

          <p className="text-cyan-500 text-sm">
            Accédez à votre espace patient
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-4">

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-cyan-700">
              Adresse email
            </label>

            <input
              type="email"
              name="email"
              placeholder="votre@email.fr"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 
                border border-cyan-100 
                bg-white/70
                rounded-xl px-4 py-3 
                focus:ring-2 focus:ring-cyan-300 
                outline-none"
              required
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="text-sm font-medium text-cyan-700">
              Mot de passe
            </label>

            <input
              type="password"
              name="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="w-full mt-1 
                border border-cyan-100 
                bg-white/70
                rounded-xl px-4 py-3 
                focus:ring-2 focus:ring-cyan-300 
                outline-none"
              required
            />
          </div>

          {/* ERROR */}
          {error && (
            <div className="text-rose-400 text-sm">
              {error}
            </div>
          )}

          {/* FORGOT */}
          <div className="text-right text-sm">
            <Link
              to="/forgot-password"
              className="text-cyan-500 hover:underline"
            >
              Mot de passe oublié ?
            </Link>
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full 
              bg-gradient-to-r from-cyan-400 to-sky-400
              hover:from-cyan-500 hover:to-sky-500
              text-white py-3 rounded-xl font-semibold 
              transition shadow-md"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>

        {/* REGISTER */}
        <p className="text-center text-sm mt-5 text-cyan-600">
          Vous n'avez pas de compte ?{" "}
          <Link
            to="/register"
            className="text-cyan-500 font-medium hover:underline"
          >
            Créer un compte
          </Link>
        </p>

      </div>
    </div>
  </div>
);
}