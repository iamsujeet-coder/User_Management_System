import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";
const userClient = axios.create({ baseURL: `${API_BASE_URL}/users` });

export const getUsers = async (page, limit) => {
  const response = await userClient.get("/", {
    params: { page, limit },
  });
  return response.data;
};

export const searchUsers = async (q, page, limit) => {
  const response = await userClient.get("/search", {
    params: { q, page, limit },
  });
  return response.data;
};

export const getUserById = async (id) => {
  const response = await userClient.get(`/${id}`);
  return response.data.data;
};

export const createUser = async (payload) => {
  const response = await userClient.post("/", payload);
  return response.data;
};

export const updateUser = async (id, payload) => {
  const response = await userClient.put(`/${id}`, payload);
  return response.data;
};

export const deleteUser = async (id) => {
  const response = await userClient.delete(`/${id}`);
  return response.data;
};

export const getCsvExportUrl = () => `${API_BASE_URL}/users/export/csv`;
