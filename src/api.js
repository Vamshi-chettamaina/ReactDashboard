import axios from "axios";

// const API_URL = "http://127.0.0.1:8000/api/students/";
const API_URL = import.meta.env.VITE_API_BASE_URL;

// Get all students
export const getStudents = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// Get one student
export const getStudent = async (id) => {
    const response = await axios.get(`${API_URL}${id}/`);
    return response.data;
};

// Create student
export const createStudent = async (studentData) => {
    const response = await axios.post(API_URL, studentData);
    return response.data;
};

// Update student
export const updateStudent = async (id, studentData) => {
    const response = await axios.put(
        `${API_URL}${id}/`,
        studentData
    );
    return response.data;
};

// Delete student
export const deleteStudent = async (id) => {
    const response = await axios.delete(`${API_URL}${id}/`);
    return response.data;
};