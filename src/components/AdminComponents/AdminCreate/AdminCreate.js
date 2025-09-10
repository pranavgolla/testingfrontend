// src/components/AdminCreate.js
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminHeader from "../AdminHeader/AdminHeader";

const AdminCreate = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/admin/register", form);
    setForm({ name: "", email: "", password: "" });
    alert("Admin created successfully");
    navigate("/admin");
  };

  return (
    <div>
      <AdminHeader />
      <h2>Create Admin</h2>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Password"
          type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};


