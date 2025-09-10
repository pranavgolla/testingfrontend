import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminHeader from "../AdminHeader/AdminHeader";

const AdminStudentDetails = () => {
  const { studentId } = useParams();
  const [student, setStudent] = useState(null);
  const [editName, setEditName] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/student/student/${studentId}`)
      .then((res) => res.json())
      .then((data) => {
        setStudent(data);
        setEditName(data.name);
      });
  }, [studentId]);

  const handleUpdate = async () => {
    await fetch(`http://localhost:5000/api/student/student/${studentId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName }),
    });
    alert("Student updated");
  };

  const handleDelete = async () => {
    await fetch(`http://localhost:5000/api/student/student/${studentId}`, {
      method: "DELETE",
    });
    alert("Student deleted");
    navigate("/admin/studentlist");
  };

  if (!student) return <div>Loading...</div>;

  return (
    <div>
      <AdminHeader />
      <h3>Edit Student</h3>
      <input value={editName} onChange={(e) => setEditName(e.target.value)} />
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default AdminStudentDetails;
