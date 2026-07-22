import React, { createContext, useContext, useState, useEffect } from "react";
import patientService from "../services/patientService";
import doctorService from "../services/doctorService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Rehydrate auth state on mount
    const savedToken = localStorage.getItem("cogni_token");
    const savedUser = localStorage.getItem("cogni_user");

    if (savedToken && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setToken(savedToken);
        setUser(parsedUser);
        setRole(parsedUser.role || "PATIENT");
      } catch (err) {
        console.error("Failed to parse stored user auth data", err);
        localStorage.removeItem("cogni_token");
        localStorage.removeItem("cogni_user");
      }
    }
    setLoading(false);
  }, []);

  const loginPatient = async (credentials) => {
    try {
      const data = await patientService.login(credentials);
      const authToken = data.token || "mock-jwt-patient-token-session";
      const userData = data.user || {
        id: data.id || "pat-101",
        fullName: data.fullName || credentials.email.split("@")[0],
        email: credentials.email,
        role: "PATIENT",
        age: data.age || 62,
        gender: data.gender || "Male",
        phone: data.phone || "+1 (555) 234-5678",
        medicalHistory: data.medicalHistory || "Mild memory concerns reported by family.",
        emergencyContact: data.emergencyContact || "+1 (555) 987-6543",
      };

      localStorage.setItem("cogni_token", authToken);
      localStorage.setItem("cogni_user", JSON.stringify(userData));

      setToken(authToken);
      setUser(userData);
      setRole(userData.role);
      return { success: true, user: userData };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed. Please check credentials.",
      };
    }
  };

  const loginDoctor = async (credentials) => {
    try {
      const data = await doctorService.login(credentials);
      const authToken = data.token || "mock-jwt-doctor-token-session";
      const userData = data.user || {
        id: data.id || "doc-501",
        fullName: data.fullName || "Dr. Sarah Jenkins, MD",
        email: credentials.email,
        role: "DOCTOR",
        specialization: data.specialization || "Cognitive Neurology",
        licenseNumber: data.licenseNumber || "MD-98741-NY",
        hospitalAffiliation: data.hospitalAffiliation || "Memorial Neurological Center",
        experienceYears: data.experienceYears || 14,
        phone: data.phone || "+1 (555) 888-9900",
        consultationFee: data.consultationFee || 150,
      };

      localStorage.setItem("cogni_token", authToken);
      localStorage.setItem("cogni_user", JSON.stringify(userData));

      setToken(authToken);
      setUser(userData);
      setRole(userData.role);
      return { success: true, user: userData };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Doctor login failed. Please check credentials.",
      };
    }
  };

  const registerPatient = async (patientData) => {
    try {
      const data = await patientService.register(patientData);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Registration failed. Please try again.",
      };
    }
  };

  const registerDoctor = async (doctorData) => {
    try {
      const data = await doctorService.register(doctorData);
      return { success: true, data };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Doctor registration failed. Please try again.",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem("cogni_token");
    localStorage.removeItem("cogni_user");
    setToken(null);
    setUser(null);
    setRole(null);
  };

  const updateUserProfile = (updatedData) => {
    const newUserData = { ...user, ...updatedData };
    setUser(newUserData);
    localStorage.setItem("cogni_user", JSON.stringify(newUserData));
  };

  const value = {
    user,
    token,
    role,
    loading,
    isAuthenticated: !!token,
    isPatient: role === "PATIENT",
    isDoctor: role === "DOCTOR",
    isAdmin: role === "ADMIN",
    loginPatient,
    loginDoctor,
    registerPatient,
    registerDoctor,
    logout,
    updateUserProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;
