import React, { useEffect, useState } from "react";
import axios from "axios";

const TestAverages = () => {
  const [averages, setAverages] = useState([]);

  useEffect(() => {
    axios.get("/api/student-tests/stats/averages").then(res => setAverages(res.data));
  }, []);

  return (
    <div>
      <h2>Test Averages</h2>
      {averages.map((avg, idx) => (
        <div key={idx}>
          <p><strong>Test:</strong> {avg.testTitle}</p>
          <p><strong>Subject:</strong> {avg.subject}</p>
          <p><strong>Average Score:</strong> {avg.averageScore.toFixed(2)}</p>
          <p><strong>Total Attempts:</strong> {avg.attemptCount}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default TestAverages;
