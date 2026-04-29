import React, { useEffect, useState } from "react";
import axios from "axios";

function StudentList() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const [updatedData, setUpdatedData] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await axios.get("http://localhost:8080/students");
      setStudents(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  const startEditing = (student) => {
    setEditingStudent(student.id);

    setUpdatedData({
      name: student.name,
      email: student.email,
      course: student.course
    });
  };

  const handleChange = (e) => {
    setUpdatedData({
      ...updatedData,
      [e.target.name]: e.target.value
    });
  };

  const updateStudent = async (id) => {
    try {
      await axios.put(
        `http://localhost:8080/students/${id}`,
        updatedData
      );

      alert("Student Updated Successfully");

      setEditingStudent(null);
      fetchStudents();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h2>Student List</h2>

      <table border="1" align="center">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>

              <td>
                {editingStudent === student.id ? (
                  <input
                    type="text"
                    name="name"
                    value={updatedData.name}
                    onChange={handleChange}
                  />
                ) : (
                  student.name
                )}
              </td>

              <td>
                {editingStudent === student.id ? (
                  <input
                    type="email"
                    name="email"
                    value={updatedData.email}
                    onChange={handleChange}
                  />
                ) : (
                  student.email
                )}
              </td>

              <td>
                {editingStudent === student.id ? (
                  <input
                    type="text"
                    name="course"
                    value={updatedData.course}
                    onChange={handleChange}
                  />
                ) : (
                  student.course
                )}
              </td>

              <td>
                {editingStudent === student.id ? (
                  <button onClick={() => updateStudent(student.id)}>
                    Save
                  </button>
                ) : (
                  <button onClick={() => startEditing(student)}>
                    Update
                  </button>
                )}

                <button onClick={() => deleteStudent(student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;