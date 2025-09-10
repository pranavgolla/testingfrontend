import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditTestForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    description: '',
    durationInMinutes: '',
    totalQuestions: '',
    isActive: true,
  });

  const [loading, setLoading] = useState(true);

  // Fetch test details
  useEffect(() => {
    fetch(`http://localhost:5000/api/test-series/test-series/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setFormData({
          title: data.title || '',
          subject: data.subject || '',
          description: data.description || '',
          durationInMinutes: data.durationInMinutes || '',
          totalQuestions: data.totalQuestions || '',
          isActive: data.isActive ?? true,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load test:", err);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`http://localhost:5000/api/test-series/test-series/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert('Test Series updated successfully');
        navigate('/admin/attempts'); // or redirect to detail page if needed
      } else {
        const errData = await res.json();
        alert("Error: " + errData.error);
      }
    } catch (err) {
      console.error("Update failed:", err);
      alert("Something went wrong");
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>Edit Test Series</h2>
      <form onSubmit={handleSubmit}>
        <label>Title:
          <input type="text" name="title" value={formData.title} onChange={handleChange} required />
        </label><br />

        <label>Subject:
          <input type="text" name="subject" value={formData.subject} onChange={handleChange} required />
        </label><br />

        <label>Description:
          <textarea name="description" value={formData.description} onChange={handleChange} />
        </label><br />

        <label>Duration (minutes):
          <input type="number" name="durationInMinutes" value={formData.durationInMinutes} onChange={handleChange} required />
        </label><br />

        <label>Total Questions:
          <input type="number" name="totalQuestions" value={formData.totalQuestions} onChange={handleChange} />
        </label><br />

        <label>
          Active:
          <input type="checkbox" name="isActive" checked={formData.isActive} onChange={handleChange} />
        </label><br />

        <button type="submit">Update Test</button>
      </form>
    </div>
  );
};

export default EditTestForm;
