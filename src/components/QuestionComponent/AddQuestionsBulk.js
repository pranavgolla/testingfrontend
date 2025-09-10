import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const AddQuestionsBulk = () => {
  const { testSeriesId } = useParams();
  const [questions, setQuestions] = useState([
    { questionText: '', options: ['', '', '', ''], correctAnswer: '' }
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...questions];
    if (field === 'options') {
      updated[index][field] = [...updated[index][field]];
    }
    updated[index][field] = value;
    setQuestions(updated);
  };

  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const addNewQuestion = () => {
    setQuestions([...questions, { questionText: '', options: ['', '', '', ''], correctAnswer: '' }]);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/api/questions/test-series/${testSeriesId}/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(questions)
    });
    await res.json();
    alert('Questions added in bulk');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Bulk Add Questions</h3>
      {questions.map((q, index) => (
        <div key={index}>
          <textarea
            placeholder="Question Text"
            value={q.questionText}
            onChange={e => handleChange(index, 'questionText', e.target.value)}
          />
          {q.options.map((opt, i) => (
            <input
              key={i}
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={e => handleOptionChange(index, i, e.target.value)}
            />
          ))}
          <input
            placeholder="Correct Answer"
            value={q.correctAnswer}
            onChange={e => handleChange(index, 'correctAnswer', e.target.value)}
          />
        </div>
      ))}
      <button type="button" onClick={addNewQuestion}>+ Add More</button>
      <button type="submit">Submit Bulk</button>
    </form>
  );
};

export default AddQuestionsBulk;
