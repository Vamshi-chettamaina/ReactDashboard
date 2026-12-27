// import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'


import { useEffect, useState } from "react";

import {
    getStudents,
    createStudent,
    updateStudent,
    deleteStudent
} from "./api";

import "./App.css";

function App() {

    const [students, setStudents] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: "",
        course: ""
    });

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    // Get students from Django API
    const fetchStudents = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getStudents();

            setStudents(data);

        } catch (error) {

            console.error(error);

            setError("Unable to load students. Check the Django server.");

        } finally {

            setLoading(false);

        }
    };

    // Load students when React page opens
    useEffect(() => {

        fetchStudents();

    }, []);

    // Handle form input changes
    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Clear form
    const resetForm = () => {

        setFormData({
            name: "",
            email: "",
            age: "",
            course: ""
        });

        setEditingId(null);
    };

    // Add or update student
    const handleSubmit = async (event) => {

        event.preventDefault();

        try {

            setError("");

            const studentData = {
                ...formData,
                age: Number(formData.age)
            };

            if (editingId) {

                await updateStudent(editingId, studentData);

                alert("Student updated successfully!");

            } else {

                await createStudent(studentData);

                alert("Student added successfully!");

            }

            resetForm();

            await fetchStudents();

        } catch (error) {

            console.error(error);

            setError(
                JSON.stringify(error.response?.data || "Something went wrong")
            );

        }
    };

    // Edit student
    const handleEdit = (student) => {

        setFormData({
            name: student.name,
            email: student.email,
            age: student.age,
            course: student.course
        });

        setEditingId(student.id);
    };

    // Delete student
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) return;

        try {

            await deleteStudent(id);

            alert("Student deleted successfully!");

            await fetchStudents();

        } catch (error) {

            console.error(error);

            setError("Unable to delete student.");

        }
    };

    return (

        <div className="container">

            <h1>College Student Management</h1>

            <h2>{editingId ? "Update Student" : "Add Student"}</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter student name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="age"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={handleChange}
                    min="1"
                    required
                />

                <input
                    type="text"
                    name="course"
                    placeholder="Enter course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editingId ? "Update Student" : "Add Student"}
                </button>

                {editingId && (

                    <button
                        type="button"
                        className="cancel-btn"
                        onClick={resetForm}
                    >
                        Cancel
                    </button>

                )}

            </form>

            {error && <p className="error">{error}</p>}

            <h2>Student List</h2>

            {loading ? (

                <p>Loading students...</p>

            ) : (

                <table>

                    <thead>

                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Age</th>
                            <th>Course</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {students.map((student) => (

                            <tr key={student.id}>

                                <td>{student.id}</td>

                                <td>{student.name}</td>

                                <td>{student.email}</td>

                                <td>{student.age}</td>

                                <td>{student.course}</td>

                                <td>

                                    <button
                                        onClick={() => handleEdit(student)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        onClick={() => handleDelete(student.id)}
                                    >
                                        Delete
                                    </button>

                                </td>

                            </tr>

                        ))}

                        {students.length === 0 && !loading && (

                            <tr>
                                <td colSpan="6">No students found.</td>
                            </tr>

                        )}

                    </tbody>

                </table>

            )}

        </div>

    );
}

export default App;