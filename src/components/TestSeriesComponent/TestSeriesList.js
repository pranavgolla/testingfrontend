import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAdminContext } from '../../context/AdminContext';

const TestSeriesList = () => {
  const { triggerRefresh } = useAdminContext(); // keep this
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function to fetch all test series
  const fetchTests = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/test-series/test-series');
      const data = await res.json();
      setTests(data);
    } catch (err) {
      console.error("Failed to fetch tests:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
    
  }, [triggerRefresh]); // Only run on first render

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this test?");
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:5000/api/test-series/test-series/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        alert("Test deleted successfully.");
        fetchTests(); // ⬅️ Directly call the fetch function to refresh list
      } else {
        const errData = await res.json();
        alert("Failed to delete test: " + errData.error);
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("An error occurred while deleting.");
    }
  };

  return (
    <div>
      <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>All Test Series</h3>

      {loading ? (
        <p>Loading test series...</p>
      ) : tests.length === 0 ? (
        <p>No test series found.</p>
      ) : (
        <ul>
          {tests.map(test => (
            <li key={test._id} style={{ marginBottom: '8px' }}>
              <Link to={`/admin/test-series/${test._id}`}>{test.title}</Link>
              <button
                style={{
                  marginLeft: '10px',
                  background: 'red',
                  color: 'white',
                  border: 'none',
                  padding: '4px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
                onClick={() => handleDelete(test._id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TestSeriesList;
