import api from "./api";

export const appointmentService = {
  // Create / Book New Appointment
  create: async (appointmentData) => {
    const response = await api.post("/appointments", appointmentData);
    return response.data;
  },

  // Get All Appointments
  getAll: async () => {
    const response = await api.get("/appointments");
    return response.data;
  },

  // Get Appointment by ID
  getById: async (id) => {
    const response = await api.get(`/appointments/${id}`);
    return response.data;
  },

  // Update Appointment (Date, Time, Status)
  update: async (id, updateData) => {
    const response = await api.put(`/appointments/${id}`, updateData);
    return response.data;
  },

  // Cancel / Delete Appointment
  cancel: async (id) => {
    const response = await api.delete(`/appointments/${id}`);
    return response.data;
  },

  // Get Patient's Appointment History
  getByPatientId: async (patientId) => {
    const response = await api.get(`/appointments/patient/${patientId}`);
    return response.data;
  },

  // Get Doctor's Appointment Schedule
  getByDoctorId: async (doctorId) => {
    const response = await api.get(`/appointments/doctor/${doctorId}`);
    return response.data;
  },
};

export default appointmentService;
