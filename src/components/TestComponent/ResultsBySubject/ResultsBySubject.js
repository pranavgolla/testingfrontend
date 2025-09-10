import React, { useEffect, useState } from "react";
import axios from "axios";

const ResultsBySubject = ({ subject }) => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    axios.get(`/api/student-tests/results/by-subject/${subject}`)
      .then(res => setResults(res.data));
  }, [subject]);

  return (
    <div>
      <h2>Results by Subject: {subject}</h2>
      {results.map((r, idx) => (
        <div key={idx}>
          <p><strong>Name:</strong> {r.student.name}</p>
          <p><strong>Email:</strong> {r.student.email}</p>
          <p><strong>Score:</strong> {r.score}</p>
          <p><strong>Test:</strong> {r.testTitle}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default ResultsBySubject;
