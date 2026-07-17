// src/pages/QuizPage.jsx
import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { quizData } from "../data/quizData";

const QuizPage = () => {
  const { topic } = useParams();
  const navigate = useNavigate();
  const currentQuiz = quizData[topic];

  // If a user types an invalid topic parameter manually in the address bar
  if (!currentQuiz) {
    return (
      <div className="flex h-screen flex-col items-center justify-center text-white">
        <p className="text-xl mb-4">Topic module not found.</p>
        <button onClick={() => navigate("/")} className="rounded-xl bg-indigo-600 px-4 py-2">Return Home</button>
      </div>
    );
  }

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const questions = currentQuiz.questions;
  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (optionIndex) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentIndex]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Calculate data markers to transition to the Result view
      let correctAnswersCount = 0;
      
      questions.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.answer) {
          correctAnswersCount++;
        }
      });

      const totalQuestions = questions.length;
      const wrongAnswersCount = totalQuestions - correctAnswersCount;
      const totalMarks = totalQuestions * 10;
      const obtainedMarks = correctAnswersCount * 10;
      const percentage = Math.round((obtainedMarks / totalMarks) * 100);
      const passStatus = percentage >= 50 ? "PASS" : "FAIL";

      // Pass calculations via React Router history state tracking
      navigate("/result", {
        state: {
          totalMarks,
          obtainedMarks,
          correctAnswersCount,
          wrongAnswersCount,
          percentage,
          passStatus,
          title: currentQuiz.title
        }
      });
    }
  };

  return (
    <div className="page-shell">
      <div className="quiz-header">
        <span>
          Topic: <strong style={{ color: "#fff" }}>{currentQuiz.title}</strong>
        </span>
        <span>
          Question {currentIndex + 1} of {questions.length}
        </span>
      </div>

      <div className="quiz-progress">
        <div
          className="quiz-progress__bar"
          style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
        />
      </div>

      <div className="glass-card quiz-card">
        <h3>{currentQuestion.q}</h3>

        <div className="quiz-options">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswers[currentIndex] === index;
            return (
              <button
                key={index}
                onClick={() => handleSelectOption(index)}
                className={`quiz-option ${isSelected ? "active" : ""}`}
              >
                <span className="quiz-option__letter">{String.fromCharCode(65 + index)}</span>
                <span>{option}</span>
              </button>
            );
          })}
        </div>

        <div className="quiz-actions">
          <button
            onClick={handleNext}
            disabled={selectedAnswers[currentIndex] === undefined}
            className="button-primary"
          >
            {currentIndex === questions.length - 1 ? "Submit Exam" : "Next Question"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizPage;