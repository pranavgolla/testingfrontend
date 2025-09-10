import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import AdminHeader from "../AdminHeader/AdminHeader";

const AdminDetails = () => {
  const adminId  = useParams();
  const [admin, setAdmin] = useState(null);
  const [editName, setEditName] = useState("");
  const navigate = useNavigate();
  console.log(adminId);

  useEffect(() => {
    fetch(`http://localhost:5000/api/admin/${adminId.adminId}`)
      .then((res) => res.json())
      .then((data) => {
        setAdmin(data);
        setEditName(data.name);
      });
  }, [adminId]);

  const handleUpdate = async () => {
    await fetch(`http://localhost:5000/api/admin/${adminId.adminId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName }),
    });
    alert("Admin updated");
  };

  const handleDelete = async () => {
    await fetch(`http://localhost:5000/api/admin/${adminId.adminId}`, {
      method: "DELETE",
    });
    alert("Admin deleted");
    navigate("/admins");
  };

  if (!admin) return <div>Loading...</div>;

  return (
    <div>
      <AdminHeader />
      <h3>Edit Admin</h3>
      <input value={editName} onChange={(e) => setEditName(e.target.value)} />
      <button onClick={handleUpdate}>Update</button>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
};

export default AdminDetails;
