import React, { useState, useEffect } from "react";
import axios from "axios";

const AttemptStatsDetail = ({ testSeriesId }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/student-tests/stats/attempts/${testSeriesId}`);
        setStats(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load attempt statistics.");
      } finally {
        setLoading(false);
      }
    };

    if (testSeriesId) {
      fetchStats();
    }
  }, [testSeriesId]);

  if (loading) return <p>Loading attempt stats...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="p-4 bg-white shadow rounded-md max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Attempt Stats</h2>
      <p><strong>Test Series ID:</strong> {stats.testSeriesId}</p>
      <p><strong>Total Students:</strong> {stats.totalStudents}</p>
      <p><strong>Attempted:</strong> {stats.attempted}</p>
      <p><strong>Not Attempted:</strong> {stats.notAttempted}</p>

      <div className="mt-4">
        <h3 className="font-medium">Attempted Student IDs:</h3>
        <ul className="list-disc pl-5">
          {stats.attemptedStudentIds.map(id => <li key={id}>{id}</li>)}
        </ul>
      </div>

      <div className="mt-4">
        <h3 className="font-medium">Not Attempted Student IDs:</h3>
        <ul className="list-disc pl-5">
          {stats.notAttemptedStudentIds.map(id => <li key={id}>{id}</li>)}
        </ul>
      </div>
    </div>
  );
};

export default AttemptStatsDetail;
