import api from "./api";

export const patientService = {
  // Patient Registration
  register: async (patientData) => {
    const response = await api.post("/patients/register", patientData);
    return response.data;
  },

  // Patient Login
  login: async (credentials) => {
    const response = await api.post("/patients/login", credentials);
    return response.data;
  },

  // Get Patient Profile by ID
  getById: async (id) => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  // Update Patient Profile
  update: async (id, patientData) => {
    const response = await api.put(`/patients/${id}`, patientData);
    return response.data;
  },

  // Delete Patient Profile
  delete: async (id) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },

  // Get Patient Screening History
  getScreeningHistory: async (id) => {
    const response = await api.get(`/screening/patient/${id}`);
    return response.data;
  },

  // Get Patient Appointment History
  getAppointmentHistory: async (id) => {
    const response = await api.get(`/appointments/patient/${id}`);
    return response.data;
  },
};

export default patientService;
