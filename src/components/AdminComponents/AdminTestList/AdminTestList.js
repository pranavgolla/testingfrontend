import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdminContext } from '../../../context/AdminContext';
import axios from 'axios';

const AdminTestList = () => {
  const { triggerRefresh } = useAdminContext(); // kept as per your request
  const [tests, setTests] = useState([]);
  const [visibleStats, setVisibleStats] = useState({});
  const [attemptStats, setAttemptStats] = useState({});
  const [loadingStats, setLoadingStats] = useState({});
  const [errorStats, setErrorStats] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/test-series/test-series')
      .then(res => res.json())
      .then(setTests)
      .catch(err => console.error("Error fetching tests:", err));
  }, [triggerRefresh]);

  const toggleStats = async (testId) => {
    if (visibleStats[testId]) {
      setVisibleStats(prev => ({ ...prev, [testId]: false }));
      return;
    }

    if (!attemptStats[testId]) {
      setLoadingStats(prev => ({ ...prev, [testId]: true }));
      try {
        const res = await axios.get(`http://localhost:5000/api/student-tests/stats/attempts/${testId}`);
        setAttemptStats(prev => ({ ...prev, [testId]: res.data }));
        setErrorStats(prev => ({ ...prev, [testId]: '' }));
      } catch (err) {
        console.error(err);
        setErrorStats(prev => ({ ...prev, [testId]: 'Failed to load stats' }));
      } finally {
        setLoadingStats(prev => ({ ...prev, [testId]: false }));
      }
    }

    setVisibleStats(prev => ({ ...prev, [testId]: true }));
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h3 className="text-2xl font-bold mb-4">All Test Series</h3>
      <ul className="space-y-6">
        {tests.map(test => (
          <li key={test._id} className="border p-4 rounded shadow">
            <div className="flex justify-between items-start">
              <div>
                <strong className="text-lg">{test.title}</strong>
                <p className="text-sm text-gray-600">Subject: {test.subject}</p>
              </div>
              <div>
                <button
                  className="px-2 py-1 bg-purple-500 text-white rounded"
                  onClick={() => toggleStats(test._id)}
                >
                  {visibleStats[test._id] ? 'Hide Stats' : 'Show Stats'}
                </button>
              </div>
            </div>

            {visibleStats[test._id] && (
              <div className="mt-4 p-3 bg-gray-50 border rounded text-sm">
                <h4 className="font-semibold mb-1">Test Details</h4>
                <p><strong>Description:</strong> {test.description || "N/A"}</p>
                <p><strong>Duration:</strong> {test.durationInMinutes} mins</p>
                <p><strong>Total Questions:</strong> {test.totalQuestions || "N/A"}</p>
                <p><strong>Active:</strong> {test.isActive ? "Yes" : "No"}</p>

                <hr className="my-3" />

                <h4 className="font-semibold mb-1">Attempt Stats</h4>
                {loadingStats[test._id] ? (
                  <p>Loading stats...</p>
                ) : errorStats[test._id] ? (
                  <p className="text-red-600">{errorStats[test._id]}</p>
                ) : (
                  <>
                    <p><strong>Total Students:</strong> {attemptStats[test._id]?.totalStudents}</p>
                    <p><strong>Attempted:</strong> {attemptStats[test._id]?.attempted}</p>
                    <p><strong>Not Attempted:</strong> {attemptStats[test._id]?.notAttempted}</p>

                    <details className="mt-2">
                      <summary className="cursor-pointer font-semibold">Attempted Student IDs</summary>
                      <ul className="list-disc pl-5 text-xs">
                        {attemptStats[test._id]?.attemptedStudentIds?.map(id => (
                          <li key={id}>{id}</li>
                        ))}
                      </ul>
                    </details>

                    <details className="mt-2">
                      <summary className="cursor-pointer font-semibold">Not Attempted Student IDs</summary>
                      <ul className="list-disc pl-5 text-xs">
                        {attemptStats[test._id]?.notAttemptedStudentIds?.map(id => (
                          <li key={id}>{id}</li>
                        ))}
                      </ul>
                    </details>
                  </>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminTestList;
