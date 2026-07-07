import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";

import PatientRegister from "../pages/Patient/PatientRegister";
import PatientLogin from "../pages/Patient/PatientLogin";
import PatientDashboard from "../pages/Patient/PatientDashboard";

import DoctorRegister from "../pages/Doctor/DoctorRegister";
import DoctorLogin from "../pages/Doctor/DoctorLogin";
import DoctorDashboard from "../pages/Doctor/DoctorDashboard";

import BookAppointment from "../pages/Appointment/BookAppointment";
import AppointmentHistory from "../pages/Appointment/AppointmentHistory";
import DoctorAppointments from "../pages/Appointment/DoctorAppointments";

import ScreeningTest from "../pages/Screening/ScreeningTest";
import ScreeningResult from "../pages/Screening/ScreeningResult";
import TestHistory from "../pages/Screening/TestHistory";

import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        {/* Patient */}
        <Route path="/patient/register" element={<PatientRegister />} />
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route path="/patient/dashboard" element={<PatientDashboard />} />

        {/* Doctor */}
        <Route path="/doctor/register" element={<DoctorRegister />} />
        <Route path="/doctor/login" element={<DoctorLogin />} />
        <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

        {/* Appointment */}
        <Route path="/appointment/book" element={<BookAppointment />} />
        <Route path="/appointment/history" element={<AppointmentHistory />} />
        <Route path="/doctor/appointments" element={<DoctorAppointments />} />

        {/* Screening */}
        <Route path="/screening/test" element={<ScreeningTest />} />
        <Route path="/screening/result" element={<ScreeningResult />} />
        <Route path="/screening/history" element={<TestHistory />} />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;