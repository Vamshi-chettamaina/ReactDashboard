// import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
// import './App.css'


// import { useEffect, useState } from "react";

// import {
//     getStudents,
//     createStudent,
//     updateStudent,
//     deleteStudent
// } from "./api";

// import "./App.css";

// function App() {

//     const [students, setStudents] = useState([]);

//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         age: "",
//         course: ""
//     });

//     const [editingId, setEditingId] = useState(null);

//     const [loading, setLoading] = useState(false);

//     const [error, setError] = useState("");

//     // Get students from Django API
//     const fetchStudents = async () => {

//         try {

//             setLoading(true);
//             setError("");

//             const data = await getStudents();

//             setStudents(data);

//         } catch (error) {

//             console.error(error);

//             setError("Unable to load students. Check the Django server.");

//         } finally {

//             setLoading(false);

//         }
//     };

//     // Load students when React page opens
//     useEffect(() => {

//         fetchStudents();

//     }, []);

//     // Handle form input changes
//     const handleChange = (event) => {

//         const { name, value } = event.target;

//         setFormData({
//             ...formData,
//             [name]: value
//         });
//     };

//     // Clear form
//     const resetForm = () => {

//         setFormData({
//             name: "",
//             email: "",
//             age: "",
//             course: ""
//         });

//         setEditingId(null);
//     };

//     // Add or update student
//     const handleSubmit = async (event) => {

//         event.preventDefault();

//         try {

//             setError("");

//             const studentData = {
//                 ...formData,
//                 age: Number(formData.age)
//             };

//             if (editingId) {

//                 await updateStudent(editingId, studentData);

//                 alert("Student updated successfully!");

//             } else {

//                 await createStudent(studentData);

//                 alert("Student added successfully!");

//             }

//             resetForm();

//             await fetchStudents();

//         } catch (error) {

//             console.error(error);

//             setError(
//                 JSON.stringify(error.response?.data || "Something went wrong")
//             );

//         }
//     };

//     // Edit student
//     const handleEdit = (student) => {

//         setFormData({
//             name: student.name,
//             email: student.email,
//             age: student.age,
//             course: student.course
//         });

//         setEditingId(student.id);
//     };

//     // Delete student
//     const handleDelete = async (id) => {

//         const confirmDelete = window.confirm(
//             "Are you sure you want to delete this student?"
//         );

//         if (!confirmDelete) return;

//         try {

//             await deleteStudent(id);

//             alert("Student deleted successfully!");

//             await fetchStudents();

//         } catch (error) {

//             console.error(error);

//             setError("Unable to delete student.");

//         }
//     };

//     return (

//         <div className="container">

//             <h1>College Student Management</h1>

//             <h2>{editingId ? "Update Student" : "Add Student"}</h2>

//             <form onSubmit={handleSubmit}>

//                 <input
//                     type="text"
//                     name="name"
//                     placeholder="Enter student name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="email"
//                     name="email"
//                     placeholder="Enter email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                 />

//                 <input
//                     type="number"
//                     name="age"
//                     placeholder="Enter age"
//                     value={formData.age}
//                     onChange={handleChange}
//                     min="1"
//                     required
//                 />

//                 <input
//                     type="text"
//                     name="course"
//                     placeholder="Enter course"
//                     value={formData.course}
//                     onChange={handleChange}
//                     required
//                 />

//                 <button type="submit">
//                     {editingId ? "Update Student" : "Add Student"}
//                 </button>

//                 {editingId && (

//                     <button
//                         type="button"
//                         className="cancel-btn"
//                         onClick={resetForm}
//                     >
//                         Cancel
//                     </button>

//                 )}

//             </form>

//             {error && <p className="error">{error}</p>}

//             <h2>Student List</h2>

//             {loading ? (

//                 <p>Loading students...</p>

//             ) : (

//                 <table>

//                     <thead>

//                         <tr>
//                             <th>ID</th>
//                             <th>Name</th>
//                             <th>Email</th>
//                             <th>Age</th>
//                             <th>Course</th>
//                             <th>Actions</th>
//                         </tr>

//                     </thead>

//                     <tbody>

//                         {students.map((student) => (

//                             <tr key={student.id}>

//                                 <td>{student.id}</td>

//                                 <td>{student.name}</td>

//                                 <td>{student.email}</td>

//                                 <td>{student.age}</td>

//                                 <td>{student.course}</td>

//                                 <td>

//                                     <button
//                                         onClick={() => handleEdit(student)}
//                                     >
//                                         Edit
//                                     </button>

//                                     <button
//                                         className="delete-btn"
//                                         onClick={() => handleDelete(student.id)}
//                                     >
//                                         Delete
//                                     </button>

//                                 </td>

//                             </tr>

//                         ))}

//                         {students.length === 0 && !loading && (

//                             <tr>
//                                 <td colSpan="6">No students found.</td>
//                             </tr>

//                         )}

//                     </tbody>

//                 </table>

//             )}

//         </div>

//     );
// }

// export default App;



// import { useEffect, useState } from "react";
// import {
//     getStudents,
//     createStudent,
//     updateStudent,
//     deleteStudent
// } from "./api";

// import "./App.css";

// function App() {
//     const [students, setStudents] = useState([]);

//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         age: "",
//         course: ""
//     });

//     const [editingId, setEditingId] = useState(null);
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState("");

//     // Fetch students from Django API
//     const fetchStudents = async () => {
//         try {
//             setLoading(true);
//             setError("");

//             const data = await getStudents();
//             setStudents(data);
//         } catch (error) {
//             console.error(error);
//             setError("Unable to load students. Please try again.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // Load students when page opens
//     useEffect(() => {
//         fetchStudents();
//     }, []);

//     // Handle form changes
//     const handleChange = (event) => {
//         const { name, value } = event.target;

//         setFormData((previous) => ({
//             ...previous,
//             [name]: value
//         }));
//     };

//     // Reset form
//     const resetForm = () => {
//         setFormData({
//             name: "",
//             email: "",
//             age: "",
//             course: ""
//         });

//         setEditingId(null);
//     };

//     // Add or update student
//     const handleSubmit = async (event) => {
//         event.preventDefault();

//         try {
//             setError("");

//             const studentData = {
//                 ...formData,
//                 age: Number(formData.age)
//             };

//             if (editingId !== null) {
//                 await updateStudent(editingId, studentData);
//             } else {
//                 await createStudent(studentData);
//             }

//             resetForm();
//             await fetchStudents();
//         } catch (error) {
//             console.error(error);

//             setError(
//                 JSON.stringify(
//                     error.response?.data || "Something went wrong."
//                 )
//             );
//         }
//     };

//     // Edit student
//     const handleEdit = (student) => {
//         setFormData({
//             name: student.name,
//             email: student.email,
//             age: student.age,
//             course: student.course
//         });

//         setEditingId(student.id);

//         window.scrollTo({
//             top: 0,
//             behavior: "smooth"
//         });
//     };

//     // Delete student
//     const handleDelete = async (id) => {
//         const confirmDelete = window.confirm(
//             "Are you sure you want to delete this student?"
//         );

//         if (!confirmDelete) return;

//         try {
//             setError("");
//             await deleteStudent(id);
//             await fetchStudents();
//         } catch (error) {
//             console.error(error);
//             setError("Unable to delete student.");
//         }
//     };

//     return (
//         <div className="dashboard">

//             {/* Sidebar */}
//             <aside className="sidebar">
//                 <div className="brand">
//                     <div className="brand-icon">C</div>
//                     <span>Campus<span className="brand-light">Desk</span></span>
//                 </div>

//                 <div className="sidebar-label">MENU</div>

//                 <div className="nav-item active">
//                     <span className="nav-icon">▦</span>
//                     Dashboard
//                 </div>

//                 <div className="nav-item">
//                     <span className="nav-icon">♙</span>
//                     Students
//                 </div>

//                 <div className="sidebar-footer">
//                     <div className="profile-avatar">A</div>
//                     <div>
//                         <strong>Admin</strong>
//                         <small>Administrator</small>
//                     </div>
//                 </div>
//             </aside>

//             {/* Main content */}
//             <main className="main-content">

//                 <header className="topbar">
//                     <div>
//                         <p className="welcome-text">WELCOME BACK</p>
//                         <h1>Dashboard</h1>
//                     </div>

//                     <div className="topbar-right">
//                         <div className="admin-badge">
//                             <span className="online-dot"></span>
//                             Admin Panel
//                         </div>
//                     </div>
//                 </header>

//                 {/* Introduction */}
//                 <section className="page-intro">
//                     <div>
//                         <h2>Student Management</h2>
//                         <p>Manage and organize your college student records.</p>
//                     </div>

//                     <button
//                         className="refresh-btn"
//                         onClick={fetchStudents}
//                         disabled={loading}
//                     >
//                         ↻ Refresh
//                     </button>
//                 </section>

//                 {/* Summary cards */}
//                 <section className="stats-grid">

//                     <div className="stat-card">
//                         <div className="stat-icon blue-icon">♙</div>
//                         <div>
//                             <p>Total Students</p>
//                             <h3>{students.length}</h3>
//                             <small>Registered students</small>
//                         </div>
//                     </div>

//                     <div className="stat-card">
//                         <div className="stat-icon purple-icon">▤</div>
//                         <div>
//                             <p>Total Courses</p>
//                             <h3>
//                                 {new Set(
//                                     students.map((student) =>
//                                         student.course.toLowerCase()
//                                     )
//                                 ).size}
//                             </h3>
//                             <small>Unique courses</small>
//                         </div>
//                     </div>

//                     <div className="stat-card">
//                         <div className="stat-icon green-icon">✓</div>
//                         <div>
//                             <p>Average Age</p>
//                             <h3>
//                                 {students.length
//                                     ? (
//                                         students.reduce(
//                                             (total, student) =>
//                                                 total + Number(student.age),
//                                             0
//                                         ) / students.length
//                                     ).toFixed(1)
//                                     : "0"}
//                             </h3>
//                             <small>Years</small>
//                         </div>
//                     </div>

//                 </section>

//                 {/* Add student form */}
//                 <section className="content-card">

//                     <div className="section-heading">
//                         <div>
//                             <h2>{editingId !== null ? "Update Student" : "Add New Student"}</h2>
//                             <p>
//                                 {editingId !== null
//                                     ? "Update the selected student's information."
//                                     : "Enter student details to register a new student."}
//                             </p>
//                         </div>

//                         <div className="section-icon">＋</div>
//                     </div>

//                     <form onSubmit={handleSubmit} className="student-form">

//                         <div className="input-group">
//                             <label>Student Name</label>
//                             <input
//                                 type="text"
//                                 name="name"
//                                 placeholder="Enter full name"
//                                 value={formData.name}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>

//                         <div className="input-group">
//                             <label>Email Address</label>
//                             <input
//                                 type="email"
//                                 name="email"
//                                 placeholder="Enter email address"
//                                 value={formData.email}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>

//                         <div className="input-group">
//                             <label>Age</label>
//                             <input
//                                 type="number"
//                                 name="age"
//                                 placeholder="Enter age"
//                                 value={formData.age}
//                                 onChange={handleChange}
//                                 min="1"
//                                 required
//                             />
//                         </div>

//                         <div className="input-group">
//                             <label>Course</label>
//                             <input
//                                 type="text"
//                                 name="course"
//                                 placeholder="Enter course"
//                                 value={formData.course}
//                                 onChange={handleChange}
//                                 required
//                             />
//                         </div>

//                         <div className="form-actions">
//                             <button type="submit" className="primary-btn">
//                                 {editingId !== null ? "Save Changes" : "+ Add Student"}
//                             </button>

//                             {editingId !== null && (
//                                 <button
//                                     type="button"
//                                     className="secondary-btn"
//                                     onClick={resetForm}
//                                 >
//                                     Cancel
//                                 </button>
//                             )}
//                         </div>

//                     </form>
//                 </section>

//                 {/* Student table */}
//                 <section className="content-card table-card">

//                     <div className="section-heading">
//                         <div>
//                             <h2>All Students</h2>
//                             <p>View and manage registered students.</p>
//                         </div>

//                         <span className="record-count">
//                             {students.length} Records
//                         </span>
//                     </div>

//                     {error && (
//                         <div className="error-message">
//                             {error}
//                         </div>
//                     )}

//                     {loading ? (
//                         <div className="loading-state">
//                             <div className="spinner"></div>
//                             Loading students...
//                         </div>
//                     ) : (
//                         <div className="table-wrapper">
//                             <table className="student-table">
//                                 <thead>
//                                     <tr>
//                                         <th>ID</th>
//                                         <th>STUDENT</th>
//                                         <th>EMAIL ADDRESS</th>
//                                         <th>AGE</th>
//                                         <th>COURSE</th>
//                                         <th>ACTIONS</th>
//                                     </tr>
//                                 </thead>

//                                 <tbody>
//                                     {students.map((student) => (
//                                         <tr key={student.id}>
//                                             <td className="student-id">
//                                                 #{student.id}
//                                             </td>

//                                             <td>
//                                                 <div className="student-name">
//                                                     <div className="student-avatar">
//                                                         {student.name.charAt(0).toUpperCase()}
//                                                     </div>
//                                                     <strong>{student.name}</strong>
//                                                 </div>
//                                             </td>

//                                             <td className="email-cell">
//                                                 {student.email}
//                                             </td>

//                                             <td>{student.age} yrs</td>

//                                             <td>
//                                                 <span className="course-badge">
//                                                     {student.course}
//                                                 </span>
//                                             </td>

//                                             <td>
//                                                 <div className="table-actions">
//                                                     <button
//                                                         className="edit-btn"
//                                                         onClick={() => handleEdit(student)}
//                                                     >
//                                                         Edit
//                                                     </button>

//                                                     <button
//                                                         className="delete-btn"
//                                                         onClick={() => handleDelete(student.id)}
//                                                     >
//                                                         Delete
//                                                     </button>
//                                                 </div>
//                                             </td>
//                                         </tr>
//                                     ))}

//                                     {students.length === 0 && (
//                                         <tr>
//                                             <td colSpan="6" className="empty-state">
//                                                 No students found.
//                                             </td>
//                                         </tr>
//                                     )}
//                                 </tbody>
//                             </table>
//                         </div>
//                     )}

//                 </section>

//                 <footer className="footer">
//                     College Student Management Dashboard
//                 </footer>

//             </main>
//         </div>
//     );
// }

// export default App;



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
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Fetch students from Django
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getStudents();
      setStudents(data);

    } catch (err) {
      console.error(err);
      setError("Unable to load students. Please check Django API.");

    } finally {
      setLoading(false);
    }
  };

  // Load students when page opens
  useEffect(() => {
    fetchStudents();
  }, []);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      age: "",
      course: ""
    });

    setEditingId(null);
  };

  // Open Add Student popup
  const openAddModal = () => {
    resetForm();
    setError("");
    setShowModal(true);
  };

  // Open Edit Student popup
  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      course: student.course
    });

    setEditingId(student.id);
    setError("");
    setShowModal(true);
  };

  // Close popup
  const closeModal = () => {
    if (saving) return;

    setShowModal(false);
    resetForm();
    setError("");
  };

  // Submit form: Add or Update
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (saving) return;

    try {
      setSaving(true);
      setError("");

      const studentData = {
        ...formData,
        age: Number(formData.age)
      };

      if (editingId !== null) {
        await updateStudent(editingId, studentData);
      } else {
        await createStudent(studentData);
      }

      setShowModal(false);
      resetForm();

      await fetchStudents();

    } catch (err) {
      console.error(err);

      setError(
        JSON.stringify(
          err.response?.data || "Unable to save student."
        )
      );

    } finally {
      setSaving(false);
    }
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      setError("");

      await deleteStudent(id);
      await fetchStudents();

    } catch (err) {
      console.error(err);
      setError("Unable to delete student.");

    } finally {
      setDeletingId(null);
    }
  };

  // Search students
  const filteredStudents = students.filter((student) => {
    const searchValue = search.toLowerCase();

    return (
      student.name.toLowerCase().includes(searchValue) ||
      student.email.toLowerCase().includes(searchValue) ||
      student.course.toLowerCase().includes(searchValue)
    );
  });

  // Dashboard calculations
  const totalCourses = new Set(
    students.map((student) =>
      student.course.toLowerCase()
    )
  ).size;

  const averageAge = students.length
    ? (
        students.reduce(
          (total, student) => total + Number(student.age),
          0
        ) / students.length
      ).toFixed(1)
    : "0";

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">C</div>

          <span>
            Campus<span className="brand-light">Desk</span>
          </span>
        </div>

        <p className="sidebar-label">MAIN MENU</p>

        <div className="nav-item active">
          <span>▦</span>
          Dashboard
        </div>

        <div className="nav-item">
          <span>♙</span>
          Students
        </div>

        <div className="sidebar-bottom">

          <div className="profile-avatar">A</div>

          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>

        </div>

      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">

          <div>
            <p className="welcome-text">WELCOME BACK</p>
            <h1>Dashboard</h1>
          </div>

          <div className="admin-badge">
            <span className="online-dot"></span>
            Admin Panel
          </div>

        </header>

        {/* Page introduction */}
        <section className="page-intro">

          <div>
            <h2>Student Management</h2>

            <p>
              Manage and organize your college student records.
            </p>
          </div>

          <div className="intro-actions">

            <button
              className="refresh-btn"
              type="button"
              onClick={fetchStudents}
              disabled={loading}
            >
              ↻ Refresh
            </button>

            <button
              className="add-btn"
              type="button"
              onClick={openAddModal}
            >
              ＋ Add Student
            </button>

          </div>

        </section>

        {/* Error message */}
        {error && !showModal && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Statistics */}
        <section className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon blue-icon">♙</div>

            <div>
              <p>Total Students</p>
              <h3>{students.length}</h3>
              <small>Registered students</small>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon purple-icon">▤</div>

            <div>
              <p>Total Courses</p>
              <h3>{totalCourses}</h3>
              <small>Unique courses</small>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon green-icon">✓</div>

            <div>
              <p>Average Age</p>
              <h3>{averageAge}</h3>
              <small>Years</small>
            </div>

          </div>

        </section>

        {/* Student list */}
        <section className="content-card">

          <div className="table-heading">

            <div>
              <h2>All Students</h2>
              <p>View and manage registered students.</p>
            </div>

            <span className="record-count">
              {filteredStudents.length} Records
            </span>

          </div>

          {/* Search */}
          <div className="search-container">

            <span>⌕</span>

            <input
              type="search"
              placeholder="Search by name, email or course..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

          </div>

          {/* Table */}
          {loading ? (

            <div className="loading-state">
              <div className="spinner"></div>
              Loading students...
            </div>

          ) : (

            <div className="table-wrapper">

              <table className="student-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>STUDENT</th>
                    <th>EMAIL ADDRESS</th>
                    <th>AGE</th>
                    <th>COURSE</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>

                  {filteredStudents.map((student) => (

                    <tr key={student.id}>

                      <td className="student-id">
                        #{student.id}
                      </td>

                      <td>
                        <div className="student-name">

                          <div className="student-avatar">
                            {student.name.charAt(0).toUpperCase()}
                          </div>

                          <strong>{student.name}</strong>

                        </div>
                      </td>

                      <td className="email-cell">
                        {student.email}
                      </td>

                      <td>{student.age} yrs</td>

                      <td>
                        <span className="course-badge">
                          {student.course}
                        </span>
                      </td>

                      <td>
                        <div className="table-actions">

                          <button
                            type="button"
                            className="edit-btn"
                            onClick={() => handleEdit(student)}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-btn"
                            onClick={() => handleDelete(student.id)}
                            disabled={deletingId === student.id}
                          >
                            {deletingId === student.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      </td>

                    </tr>

                  ))}

                  {filteredStudents.length === 0 && (

                    <tr>
                      <td colSpan="6" className="empty-state">

                        {search
                          ? "No matching students found."
                          : "No students found. Add your first student!"}

                      </td>
                    </tr>

                  )}

                </tbody>

              </table>

            </div>

          )}

        </section>

        <footer className="footer">
          © 2026 CampusDesk. College Student Management.
        </footer>

      </main>

      {/* Add / Edit Student Modal */}
      {showModal && (

        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >

          <div className="modal">

            {/* Modal header */}
            <div className="modal-header">

              <div>
                <h2>
                  {editingId !== null
                    ? "Update Student"
                    : "Add New Student"}
                </h2>

                <p>
                  Enter the student information below.
                </p>
              </div>

              <button
                type="button"
                className="close-btn"
                onClick={closeModal}
                disabled={saving}
              >
                ×
              </button>

            </div>

            {/* Student form */}
            <form onSubmit={handleSubmit}>

              <div className="modal-form">

                <div className="input-group">

                  <label>Student Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="input-group">

                  <label>Email Address</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="input-group">

                  <label>Age</label>

                  <input
                    type="number"
                    name="age"
                    placeholder="Enter age"
                    value={formData.age}
                    onChange={handleChange}
                    min="1"
                    required
                  />

                </div>

                <div className="input-group">

                  <label>Course</label>

                  <input
                    type="text"
                    name="course"
                    placeholder="Enter course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>

              {/* Form error */}
              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <div className="modal-actions">

                <button
                  type="button"
                  className="secondary-btn"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-btn"
                  disabled={saving}
                >
                  {saving
                    ? "Submitting..."
                    : editingId !== null
                      ? "Update Student"
                      : "Submit"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default App;
