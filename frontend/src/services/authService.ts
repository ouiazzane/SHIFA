import API from "../api/axios";

/* =========================================================
   TYPES
========================================================= */

export interface LoginData {
  email: string;
  password: string;
}

export interface User {
  id: string;
  nom: string;
  prenom: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

/* =========================================================
   INTERNAL FUNCTIONS
========================================================= */

const loginUser = async (
  data: LoginData
): Promise<LoginResponse> => {
      console.log("🟡 AXIOS SENDING:");
  console.log("data:", data);
  console.log("password length:", data.password.length);
  console.log("password chars:", [...data.password]);
  const response = await API.post(
    "/auth/login",
    data
  );

  return response.data;
};

const saveAuthData = (
  token: string,
  user: User
) => {
  localStorage.setItem("token", token);
  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );
};

const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

const getToken = (): string | null => {
  return localStorage.getItem("token");
};

const getUser = (): User | null => {
  const user =
    localStorage.getItem("user");

  return user
    ? JSON.parse(user)
    : null;
};

const isAuthenticated = (): boolean => {
  return !!localStorage.getItem("token");
};

/* =========================================================
   EXPORTS (FL KHR)
========================================================= */

export {
  loginUser,
  saveAuthData,
  logoutUser,
  getToken,
  getUser,
  isAuthenticated,
};