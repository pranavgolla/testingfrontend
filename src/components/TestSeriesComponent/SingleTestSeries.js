import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import AddQuestion from "../QuestionComponent/AddQuestion";
import ViewQuestions from "../QuestionComponent/ViewQuestions";
import AdminHeader from "../AdminComponents/AdminHeader/AdminHeader";

const SingleTestSeries = () => {
  const { id } = useParams();
  const [test, setTest] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    description: "",
    durationInMinutes: 0,
    isActive: true,
  });

  useEffect(() => {
    fetch(`http://localhost:5000/api/test-series/test-series/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTest(data);
        setFormData({
          title: data.title,
          subject: data.subject,
          description: data.description,
          durationInMinutes: data.durationInMinutes,
          isActive: data.isActive,
        });
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleUpdate = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/test-series/test-series/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        alert("Test series updated successfully");
        setTest(data.updated);
      } else {
        alert("Update failed: " + data.error);
      }
    } catch (err) {
      console.error("Update error:", err);
      alert("An error occurred while updating.");
    }
  };

  if (!test) return <div>Loading...</div>;

  return (
    <>
      <AdminHeader />
      <div className="p-4 max-w-2xl mx-auto bg-white shadow rounded">
        <h1 className="text-2xl font-bold mb-4">Edit Test Series</h1>

        <label className="block mb-2">
          Title:
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-1 border rounded"
          />
        </label>

        <label className="block mb-2">
          Subject:
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            className="w-full p-1 border rounded"
          />
        </label>

        <label className="block mb-2">
          Description:
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-1 border rounded"
          />
        </label>

        <label className="block mb-2">
          Duration (minutes):
          <input
            type="number"
            name="durationInMinutes"
            value={formData.durationInMinutes}
            onChange={handleChange}
            className="w-full p-1 border rounded"
          />
        </label>

        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
          />
          Active
        </label>

        <button
          onClick={handleUpdate}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Update Test Series
        </button>
      </div>

      <AddQuestion id={id} />
      <ViewQuestions id={id} />
    </>
  );
};

export default SingleTestSeries;
