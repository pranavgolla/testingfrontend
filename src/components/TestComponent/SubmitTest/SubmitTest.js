import React, { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const SubmitTest = () => {
  const {id}=useParams()
  const testSeriesId = id;
const studentId = JSON.parse(localStorage.getItem("student"))._id;
  //http://localhost:5000/api/student-tests/student/tests/66a4c3f2e3b5f729dc1f7c88/6878fbb13e2e48844becdeb2/result
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [duration, setDuration] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const timerRef = useRef(null);
  const navigate = useNavigate();

  // Step 1: Check if already submitted on page load
  useEffect(() => {
    const checkIfSubmitted = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/student-tests/student/tests/${studentId}/${testSeriesId}/result`
        );
        console.log("Submission check response:", res.data);

        if (res.status === 200) {
          alert("Test already submitted. Redirecting to result page...");
          navigate(`/student/results/${testSeriesId}`);
        } 
      } catch (err) {
        if (err.response?.status !== 404) {
          console.error("Error checking test result", err);
        }
      }
    };
    checkIfSubmitted();
  }, [studentId, testSeriesId, navigate]);

  // Step 2: Fetch test metadata & questions
  useEffect(() => {
    const fetchTestAndQuestions = async () => {
      try {
        const [testRes, questionsRes] = await Promise.all([
          axios.get(
            `http://localhost:5000/api/test-series/test-series/${testSeriesId}`
          ),
          axios.get(
            `http://localhost:5000/api/questions/test-series/${testSeriesId}/questions`
          ),
        ]);
        setQuestions(questionsRes.data);
        const testDuration = testRes.data.durationInMinutes;
        setDuration(testDuration);
        setTimeLeft(testDuration * 60);
        setLoading(false);
      } catch (err) {
        setError("Failed to load test or questions");
        setLoading(false);
      }
    };

    fetchTestAndQuestions();
  }, [testSeriesId]);

  // Step 3: Submit handler
  const handleSubmit = useCallback(
    async (auto = false) => {
      if (submitting) return;

      const answers = questions.map((q) => ({
        questionId: q._id,
        selectedAnswer: selectedAnswers[q._id] || "", // empty string if unanswered
      }));

      try {
        setSubmitting(true);
        await axios.post(
          `http://localhost:5000/api/student-tests/student/tests/${testSeriesId}/submit`,
          {
            studentId,
            answers,
          }
        );
        alert(
          auto
            ? "Test auto-submitted due to time or tab switch."
            : "Test submitted successfully."
        );
        navigate(`/student/results/${testSeriesId}`);
      } catch (err) {
        const errorMsg = err?.response?.data?.error || "Submission failed";
        if (errorMsg === "Test already attempted.") {
          alert("Test was already submitted. Redirecting to result page...");
          navigate(`/student/results/${testSeriesId}`);
        } else {
          alert(errorMsg);
        }
      } finally {
        setSubmitting(false);
      }
    },
    [studentId, selectedAnswers, questions, testSeriesId, navigate, submitting]
  );

  // Step 4: Timer
  useEffect(() => {
    if (!timeLeft || submitting) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleSubmit(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [timeLeft, submitting, handleSubmit]);

  // Step 5: Auto-submit on tab change or reload
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      handleSubmit(true);
      e.returnValue = "";
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        alert("You changed the tab. Test will be submitted.");
        handleSubmit(true);
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [handleSubmit]);

  const handleChange = (questionId, option) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  };

  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  if (loading) return <p>Loading test and questions...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Submit Test</h2>
        <span className="text-lg font-mono bg-gray-100 px-3 py-1 rounded border">
          ⏱️ {formatTime(timeLeft)}
        </span>
      </div>

      {questions.map((q, index) => {
        const isUnanswered = !selectedAnswers[q._id];
        return (
          <div
            key={q._id}
            className={`mb-4 border-b pb-2 rounded ${
              isUnanswered ? "bg-red-100 border-l-4 border-red-500" : ""
            }`}
          >
            <p className="font-medium">
              {index + 1}. {q.questionText}
              {isUnanswered && (
                <span className="text-red-500 text-sm ml-2">(Unanswered)</span>
              )}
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
        );
      })}

      <button
        onClick={() => handleSubmit(false)}
        disabled={submitting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        {submitting ? "Submitting..." : "Submit Test"}
      </button>
    </div>
  );
};

export default SubmitTest;
