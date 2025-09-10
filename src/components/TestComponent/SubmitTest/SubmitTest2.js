import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SubmitTest = () => {
  const testSeriesId = "6878fbb13e2e48844becdeb2"; // Replace with dynamic value if needed
  const studentId = "66a4c3f2e3b5f729dc1f7c88";    // ✅ Replace with actual logged-in student ID

  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/questions/test-series/${testSeriesId}/questions`
        );
        setQuestions(res.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load questions");
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [testSeriesId]);

  const handleChange = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const handleSubmit = async () => {
    const answers = questions
      .filter((q) => selectedAnswers[q._id]) // Only answered
      .map((q) => ({
        questionId: q._id,
        selectedAnswer: selectedAnswers[q._id],
      }));

    if (answers.length === 0) {
      alert("Please select at least one answer.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await axios.post(
        `http://localhost:5000/api/student-tests/student/tests/${testSeriesId}/submit`,
        {
          studentId,
          answers,
        }
      );
      alert("Test submitted successfully!");
      console.log("Submission Result:", res.data);
      navigate("/student/results"); // Navigate to results or home
    } catch (err) {
      console.error("Submit error:", err.response?.data || err.message);
      alert(err.response?.data?.error || "Submission failed.");
      navigate("/student/results");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p>Loading questions...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Submit Test</h2>
      {questions.map((q, index) => (
        <div key={q._id} className="mb-4 border-b pb-2">
          <p className="font-medium">
            {index + 1}. {q.questionText}
          </p>
          <ul className="mt-2">
            {q.options.map((option, i) => (
              <li key={i} className="flex items-center mb-1">
                <input
                  type="radio"
                  name={q._id}
                  value={option}
                  checked={selectedAnswers[q._id] === option}
                  onChange={() => handleChange(q._id, option)}
                  className="mr-2"
                />
                {option}
              </li>
            ))}
          </ul>
        </div>
      ))}
      <button
        onClick={handleSubmit}
        disabled={submitting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {submitting ? "Submitting..." : "Submit Test"}
      </button>
    </div>
  );
};

export default SubmitTest;
