import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const ActiveTestSeries = () => {
  const [activeTests, setActiveTests] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/test-series/test-series/active')
      .then(res => res.json())
      .then(setActiveTests);
  }, []);

  return (
    <div>
      <h3>Active Test Series</h3>
      <ul>
        {activeTests.map(test => (
          <li key={test._id}>
            <Link to={`/test/${test._id}/take`}>{test.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ActiveTestSeries;
