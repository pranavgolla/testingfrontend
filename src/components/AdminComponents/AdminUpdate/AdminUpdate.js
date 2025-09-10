// src/components/AdminUpdate.js
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '' });

  useEffect(() => {
    axios.get(`http://localhost:5000/api/admin/${id}`)
      .then((res) => setForm(res.data))
      .catch(console.error);
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    await axios.put(`http://localhost:5000/api/admin/${id}`, form);
    navigate('/admin');
  };

  return (
    <div>
      <h2>Update Admin</h2>
      <form onSubmit={handleUpdate}>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default AdminUpdate;
