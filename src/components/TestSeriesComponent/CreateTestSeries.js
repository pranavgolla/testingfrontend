import React, { useState, useEffect } from 'react';
import { useAdminContext } from '../../context/AdminContext';

const CreateTestSeries = () => {
  const {refresh} = useAdminContext();
  const adminId =JSON.parse(localStorage.getItem('admin'))._id // Assuming adminId is stored in localStorage
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    description: '',
    durationInMinutes: '',
    isActive: true,
    createdBy: '' // Will be set via useEffect
  });

  // Log adminId to make sure it's received correctly
  useEffect(() => {
    if (adminId) {
      setFormData(prev => ({
        ...prev,
        createdBy: adminId
      }));
    }
  }, [adminId]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (!formData.createdBy) {
      alert("Admin ID is missing!");
      return;
    }

    try {
      const res = await fetch('http://localhost:5000/api/test-series/test-series', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        alert('✅ Test series created');
        refresh(); // Trigger refresh to update test series list
      } else {
        alert(`❌ Error: ${data.error || 'Failed to create test series'}`);
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        onChange={handleChange}
        value={formData.title}
        required
      />
      <input
        name="subject"
        placeholder="Subject"
        onChange={handleChange}
        value={formData.subject}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
        value={formData.description}
        required
      />
      <input
        name="durationInMinutes"
        type="number"
        placeholder="Duration (min)"
        onChange={handleChange}
        value={formData.durationInMinutes}
        required
      />
      <label>
        Active:
        <input
          name="isActive"
          type="checkbox"
          checked={formData.isActive}
          onChange={handleChange}
        />
      </label>

      {/* Hidden field to store createdBy */}
      <input type="hidden" name="createdBy" value={formData.createdBy} />

      <button type="submit">Create Test Series</button>
    </form>
  );
};

export default CreateTestSeries;
