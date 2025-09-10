import React, {useState } from 'react';
import { useParams } from 'react-router-dom';

const TestResult = () => {
  const { id } = useParams(); // testSeriesId
  const [studentId, setStudentId] = useState('');
  const [result, setResult] = useState(null);

  const handleViewResult = async () => {
    const res = await fetch(`http://localhost:5000/api/student-tests/student/tests/${id}/result`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId })
    });
    const data = await res.json();
    setResult(data);
  };

  return (
    <div>
      <h3>View Test Result</h3>
      <input
        placeholder="Enter Student ID"
        value={studentId}
        onChange={e => setStudentId(e.target.value)}
      />
      <button onClick={handleViewResult}>Get Result</button>

      {result && (
        <div>
          <h4>Score: {result.score}</h4>
          <ul>
            {result.answers.map((ans, index) => (
              <li key={index}>
                Q: {ans.questionText}<br />
                Your Answer: {ans.selectedAnswer}<br />
                Correct Answer: {ans.correctAnswer}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default TestResult;
