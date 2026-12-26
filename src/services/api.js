import axios from "axios";

// Set VITE_API_URL in a .env file to point at another backend.
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const uploadDataset = async (file) => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post("/datasets/upload", formData);

  return response.data;
};

export const getDataset = async (datasetId) => {
  const response = await api.get(`/datasets/${datasetId}`);

  return response.data;
};

export const askQuestion = async (datasetId, message, history = []) => {
  const response = await api.post("/chat/", {
    dataset_id: datasetId,
    message,
    history,
  });

  return response.data;
};

// Turns an axios error into a message a person can read.
export const getErrorMessage = (error, fallback) => {
  const detail = error?.response?.data?.detail;

  if (Array.isArray(detail)) {
    return detail
      .map((item) => (typeof item === "string" ? item : item.msg))
      .join(" ");
  }

  if (typeof detail === "string") {
    return detail;
  }

  if (error?.code === "ERR_NETWORK") {
    return `Could not reach the backend at ${API_BASE_URL}. Is it running?`;
  }

  return fallback;
};

export default api;
