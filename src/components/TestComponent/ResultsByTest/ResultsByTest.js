import React, { useEffect, useState } from "react";
import axios from "axios";

const ResultsByTest = ({ testSeriesId }) => {
  const [results, setResults] = useState([]);

  useEffect(() => {
    axios.get(`/api/student-tests/results/by-test/${testSeriesId}`)
      .then(res => setResults(res.data));
  }, [testSeriesId]);

  return (
    <div>
      <h2>Results by Test</h2>
      {results.map((r, idx) => (
        <div key={idx}>
          <p><strong>Name:</strong> {r.student.name}</p>
          <p><strong>Email:</strong> {r.student.email}</p>
          <p><strong>Score:</strong> {r.score}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default ResultsByTest;
