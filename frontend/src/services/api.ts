import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;
const API_URL = `${API_BASE_URL}/users`;

export const getUsers = () => axios.get(API_URL);
export const createUser = (data: any) => axios.post(API_URL, data);
export const updateUser = (id: string, data: any) =>
  axios.put(`${API_URL}/${id}`, data);
export const deleteUser = (id: string) =>
  axios.delete(`${API_URL}/${id}`);
