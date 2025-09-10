import React, { useEffect, useState } from 'react';
import { useAdminContext } from '../../context/AdminContext';

const ViewQuestions = ({ id }) => {
  const [questions, setQuestions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});
  const testSeriesId = id;
  const { triggerRefresh } = useAdminContext();

  useEffect(() => {
    fetch(`http://localhost:5000/api/questions/test-series/${testSeriesId}/questions`)
      .then(res => res.json())
      .then(setQuestions)
      .catch(err => console.error("Failed to fetch questions:", err));
  }, [testSeriesId, triggerRefresh]);

  const handleDelete = async (questionId) => {
    try {
      await fetch(`http://localhost:5000/api/questions/question/${questionId}`, {
        method: 'DELETE'
      });
      setQuestions(prev => prev.filter(q => q._id !== questionId));
    } catch (error) {
      console.error("Error deleting question:", error);
      alert("Failed to delete question.");
    }
  };

  const handleEdit = (question) => {
    console.log("Editing question:", question);
    setEditingId(question._id);
    setEditData({ ...question }); // Clone question to local editData
  };

  const handleUpdate = async () => {
    try {
      await fetch(`http://localhost:5000/api/questions/question/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editData)
      });
      alert("Question updated successfully");
      setEditingId(null);
      // Refetch updated list
      const res = await fetch(`http://localhost:5000/api/questions/test-series/${testSeriesId}/questions`);
      const data = await res.json();
      setQuestions(data);
    } catch (error) {
      console.error("Error updating question:", error);
      alert("Failed to update question.");
    }
  };

  const handleChange = (e, index = null) => {
    const { name, value } = e.target;
    if (name === 'options') {
      const newOptions = [...editData.options];
      newOptions[index] = value;
      setEditData(prev => ({ ...prev, options: newOptions }));
    } else {
      setEditData(prev => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div>
      <h3>Questions in Test Series</h3>
      <ul>
        {questions.map(q => (
          <li key={q._id} style={{ marginBottom: '20px' }}>
            {editingId === q._id ? (
              <>
                <input
                  type="text"
                  name="questionText"
                  value={editData.questionText}
                  onChange={handleChange}
                  style={{ width: '100%' }}
                />
                {editData.options.map((opt, i) => (
                  <input
                    key={i}
                    type="text"
                    name="options"
                    value={opt}
                    onChange={(e) => handleChange(e, i)}
                    style={{ display: 'block', marginBottom: '5px', width: '100%' }}
                  />
                ))}
                <input
                  type="text"
                  name="correctAnswer"
                  value={editData.correctAnswer}
                  onChange={handleChange}
                  style={{ width: '100%' }}
                />
                <button onClick={handleUpdate}>Save</button>
                <button onClick={() => setEditingId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <strong>{q.questionText}</strong>
                <ul>
                  {q.options.map((opt, i) => <li key={i}>{opt}</li>)}
                </ul>
                <p><strong>Correct:</strong> {q.correctAnswer}</p>
                <button onClick={() => handleEdit(q)}>Update</button>{' '}
                <button onClick={() => handleDelete(q._id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ViewQuestions;
