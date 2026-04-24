import axios from "axios";
import config from "../config/config";
 
const { API_BASE_URL, ENDPOINTS } = config;
 

const api = axios.create({
  baseURL: API_BASE_URL,
});
 

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
 
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
 
  return req;
});
 

 
export const getAllStudents = async () => {
  const res = await api.get(`${ENDPOINTS.STUDENT}/getall`);
  return res.data;
};
 
export const createStudent = async (student) => {
  const res = await api.post(`${ENDPOINTS.STUDENT}/create`, student);
  return res.data;
};
 
export const updateStudent = async (student) => {
  const res = await api.put(`${ENDPOINTS.STUDENT}/update`, student);
  return res.data;
};
 
export const deleteStudent = async (id) => {
  const res = await api.delete(`${ENDPOINTS.STUDENT}/delete`, {
    params: { Id: id }
  });
  return res.data;
};

export const getStudentById = async (id) => {
    const res = await api.get(
        `${ENDPOINTS.STUDENT}/getbyId`,
        {
            params: {Id: id}
        }
    );
    return res.data;
};

 
export const getCourses = async () => {
  const res = await api.get(`${ENDPOINTS.COURSE}/getall`);
  return res.data;
};