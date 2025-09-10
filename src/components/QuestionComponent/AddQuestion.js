import React, { useState } from 'react';
import { useAdminContext } from '../../context/AdminContext';

const AddQuestion = ({ id }) => {
  const [formData, setFormData] = useState({
    questionText: '',
    options: ['', '', '', ''],
    correctAnswer: ''
  });
  const {refresh} = useAdminContext();

  // Handle changes to basic text inputs (like questionText, correctAnswer)
  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle changes to individual options
  const handleOptionChange = (value, index) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  // Handle form submit
  const handleSubmit = async e => {
    e.preventDefault();

    // Merge id from props as testSeriesId
    const dataToSend = {
      ...formData,
      testSeriesId: id
    };

    try {
      const res = await fetch('http://localhost:5000/api/questions/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataToSend)
      });

      const result = await res.json();
      if (!res.ok) {
        alert(`Error: ${result.error || 'Failed to add question'}`);
        return;
      }
      refresh(); // Trigger refresh to update questions list

      alert('Question added successfully');

      // Reset form after submission
      setFormData({
        questionText: '',
        options: ['', '', '', ''],
        correctAnswer: ''
      });
    } catch (error) {
      console.error('Submission error:', error);
      alert('Something went wrong. Try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Showing testSeriesId as read-only */}
      <input
        name="testSeriesId"
        placeholder="Test Series ID"
        value={id}
        readOnly
      />

      <textarea
        name="questionText"
        placeholder="Question"
        onChange={handleChange}
        value={formData.questionText}
        required
      />

      {formData.options.map((opt, idx) => (
        <input
          key={idx}
          placeholder={`Option ${idx + 1}`}
          value={opt}
          onChange={e => handleOptionChange(e.target.value, idx)}
          required
        />
      ))}

      <input
        name="correctAnswer"
        placeholder="Correct Answer"
        onChange={handleChange}
        value={formData.correctAnswer}
        required
      />

      <button type="submit">Add Question</button>
    </form>
  );
};

export default AddQuestion;
