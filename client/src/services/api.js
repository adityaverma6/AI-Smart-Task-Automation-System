import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const createTask = (data) => API.post("/tasks", data);
export const getTasks = () => API.get("/tasks");
export const uploadPDF = (formData) => API.post("/upload", formData);

export default API;