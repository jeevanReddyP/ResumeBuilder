import axios from "axios";

const API = axios.create({
  baseURL: "https://resumebuilderback-rf7x.onrender.com/api"
});

// ✅ Attach token automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ✅ Handle unauthorized globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

// =======================
// AUTH
// =======================
export const register = (data) =>
  API.post("/auth/register", data).then((res) => res.data);

export const login = (data) =>
  API.post("/auth/login", data).then((res) => res.data);

// =======================
// UPLOAD
// =======================
export const uploadPhoto = (formData) =>
  API.post("/uploads/photo", formData, {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  }).then((res) => res.data);

// =======================
// RESUMES
// =======================
// =======================
// RESUMES
// =======================
export const createResume = (data) =>
  API.post("/resume", data).then((res) => res.data);

export const getResumes = () =>
  API.get("/resume").then((res) => res.data);

export const getResume = (id) =>
  API.get(`/resume/${id}`).then((res) => res.data);

// you used PATCH in backend, so use patch in frontend
export const updateResume = (id, data) =>
  API.patch(`/resume/${id}`, data).then((res) => res.data);

export const deleteResume = (id) =>
  API.delete(`/resume/${id}`).then((res) => res.data);

// If you want "my resumes"
// IMPORTANT: /resume/me must come BEFORE /resume/:id in backend to avoid conflict
export const getMyResumes = () =>
  API.get("/resume/me").then((res) => res.data);

export const downloadResume = (id, templateId = "classic", theme = "light") =>
  API.get(`/resume/${id}/download`, {
    params: { templateId, theme },
    responseType: "blob",
  });



export default API;
