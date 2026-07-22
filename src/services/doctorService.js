import api from "./api";

export const doctorService = {
  // Doctor Registration
  register: async (doctorData) => {
    const response = await api.post("/doctors/register", doctorData);
    return response.data;
  },

  // Doctor Login
  login: async (credentials) => {
    const response = await api.post("/doctors/login", credentials);
    return response.data;
  },

  // Get All Verified Doctors
  getAllDoctors: async () => {
    const response = await api.get("/doctors");
    return response.data;
  },

  // Get Doctor Profile by ID
  getById: async (id) => {
    const response = await api.get(`/doctors/${id}`);
    return response.data;
  },

  // Update Doctor Profile & Schedule Slots
  update: async (id, doctorData) => {
    const response = await api.put(`/doctors/${id}`, doctorData);
    return response.data;
  },

  // Get Assigned Patients & Screening Reports for Doctor
  getAssignedPatients: async (doctorId) => {
    const response = await api.get(`/doctors/${doctorId}/patients`);
    return response.data;
  },
};

export default doctorService;
