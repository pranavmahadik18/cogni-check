import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";

import PatientRegister from "../pages/Patient/PatientRegister";
import PatientLogin from "../pages/Patient/PatientLogin";
import PatientDashboard from "../pages/Patient/PatientDashboard";
import PatientProfile from "../pages/Patient/PatientProfile";

import DoctorRegister from "../pages/Doctor/DoctorRegister";
import DoctorLogin from "../pages/Doctor/DoctorLogin";
import DoctorDashboard from "../pages/Doctor/DoctorDashboard";
import DoctorProfile from "../pages/Doctor/DoctorProfile";

import BookAppointment from "../pages/Appointment/BookAppointment";
import AppointmentHistory from "../pages/Appointment/AppointmentHistory";
import DoctorAppointments from "../pages/Appointment/DoctorAppointments";

import ScreeningTest from "../pages/Screening/ScreeningTest";
import ScreeningResult from "../pages/Screening/ScreeningResult";
import TestHistory from "../pages/Screening/TestHistory";

import AdminLogin from "../pages/Admin/AdminLogin";
import AdminDashboard from "../pages/Admin/AdminDashboard";

import NotFound from "../pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Module 1 Home */}
        <Route path="/" element={<Home />} />

        {/* Module 2 Patient */}
        <Route path="/patient/register" element={<PatientRegister />} />
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route
          path="/patient/dashboard"
          element={
            <ProtectedRoute allowedRoles={["PATIENT", "ADMIN"]}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/patient/profile"
          element={
            <ProtectedRoute allowedRoles={["PATIENT", "ADMIN"]}>
              <PatientProfile />
            </ProtectedRoute>
          }
        />

        {/* Module 3 Doctor */}
        <Route path="/doctor/register" element={<DoctorRegister />} />
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route
          path="/doctor/dashboard"
          element={
            <ProtectedRoute allowedRoles={["DOCTOR", "ADMIN"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor/profile"
          element={
            <ProtectedRoute allowedRoles={["DOCTOR", "ADMIN"]}>
              <DoctorProfile />
            </ProtectedRoute>
          }
        />

        {/* Appointment */}
        <Route path="/appointment/book" element={<BookAppointment />} />
        <Route path="/appointment/history" element={<AppointmentHistory />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />

        {/* Screening */}
        <Route path="/screening/test" element={<ScreeningTest />} />
        <Route path="/screening/result" element={<ScreeningResult />} />
        <Route path="/screening/history" element={<TestHistory />} />

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;