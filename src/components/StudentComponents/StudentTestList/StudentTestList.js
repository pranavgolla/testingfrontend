import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StudentHeader from "../StudentHeader/StudentHeader";

const StudentTestTabs = () => {
  const [attemptedTests, setAttemptedTests] = useState([]);
  const [unattemptedTests, setUnattemptedTests] = useState([]);
  const [activeTab, setActiveTab] = useState("attempted");
  const [loading, setLoading] = useState(true);

  const student = JSON.parse(localStorage.getItem("student"));
  const studentId = student?._id;

  useEffect(() => {
    const fetchTests = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/test-series/test-series");
        const tests = await res.json();

        const attempted = [];
        const unattempted = [];

        for (let test of tests) {
          const resultRes = await fetch(
            `http://localhost:5000/api/student-tests/student/tests/${studentId}/${test._id}/result`
          );
          if (resultRes.ok) {
            attempted.push(test);
          } else {
            unattempted.push(test);
          }
        }

        setAttemptedTests(attempted);
        setUnattemptedTests(unattempted);
      } catch (err) {
        console.error("Error fetching tests:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, [studentId]);

  if (loading) return <div>Loading tests...</div>;

  return (
    <>
      <StudentHeader />
      <div className="test-tabs-container" style={{ padding: "1rem" }}>
        <div className="tab-buttons" style={{ marginBottom: "1rem" }}>
          <button
            onClick={() => setActiveTab("attempted")}
            style={{
              marginRight: "1rem",
              padding: "0.5rem 1rem",
              backgroundColor: activeTab === "attempted" ? "#007bff" : "#e0e0e0",
              color: activeTab === "attempted" ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Attempted
          </button>
          <button
            onClick={() => setActiveTab("unattempted")}
            style={{
              padding: "0.5rem 1rem",
              backgroundColor: activeTab === "unattempted" ? "#007bff" : "#e0e0e0",
              color: activeTab === "unattempted" ? "#fff" : "#000",
              border: "none",
              borderRadius: "4px",
            }}
          >
            Unattempted
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "attempted" ? (
            attemptedTests.length > 0 ? (
              <ul>
                {attemptedTests.map((test) => (
                  <li key={test._id} style={{ marginBottom: "0.5rem" }}>
                    <strong>{test.title}</strong> - {test.subject} <br />
                    <Link to={`/student/results/${test._id}`}>View Result</Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No attempted tests.</p>
            )
          ) : unattemptedTests.length > 0 ? (
            <ul>
              {unattemptedTests.map((test) => (
                <li key={test._id} style={{ marginBottom: "0.5rem" }}>
                  <strong>{test.title}</strong> - {test.subject} <br />
                  <Link to={`/student/tests/${test._id}/submit`}>Take Test</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No unattempted tests.</p>
          )}
        </div>
      </div>
    </>
  );
};

export default StudentTestTabs;
