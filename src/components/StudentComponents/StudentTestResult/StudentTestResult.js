import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import StudentHeader from "../StudentHeader/StudentHeader";

const StudentTestResult = () => {
  // ✅ Static values for testing
  const studentId = JSON.parse(localStorage.getItem("student"))._id;
  const { id } = useParams(); // testSeriesId
  const testSeriesId = id;

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchResult = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/student-tests/student/tests/${studentId}/${testSeriesId}/result`
        );
        setResult(res.data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          setResult(null); // Not found, but not a crash
        } else {
          setError("Failed to fetch result.");
          console.error("Error fetching result:", err);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [studentId,testSeriesId]);

  if (loading) return <p className="text-gray-600">Loading result...</p>;
  if (error) return <p className="text-red-600">{error}</p>;
  if (!result)
    return <p className="text-gray-500">No result found for this test.</p>;

  return (
    <>
      <StudentHeader />
      <div className="p-4 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-2">Test Result</h2>
        <p>
          <strong>Score:</strong> {result.score} / {result.totalQuestions}
        </p>
        <p>
          <strong>Percentage:</strong> {result.percentage}%
        </p>
        <p>
          <strong>Submitted At:</strong>{" "}
          {new Date(result.submittedAt).toLocaleString()}
        </p>

        <h3 className="text-xl font-semibold mt-6 mb-2">Your Answers</h3>
        {result.answers.length > 0 ? (
          <ul className="space-y-4">
            {result.answers.map((ans, index) => (
              <li key={index} className="border p-3 rounded bg-white shadow-sm">
                <p className="font-medium">
                  {index + 1}. {ans.questionText}
                </p>
                <p
                  className={ans.isCorrect ? "text-green-600" : "text-red-600"}
                >
                  Your Answer: {ans.selectedAnswer || "Not Answered"}
                </p>
                {!ans.isCorrect && (
                  <p className="text-blue-600">
                    Correct Answer: {ans.correctAnswer}
                  </p>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600">No answers submitted.</p>
        )}
      </div>
    </>
  );
};

export default StudentTestResult;
