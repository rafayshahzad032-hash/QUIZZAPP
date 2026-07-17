// src/pages/Result.jsx
import { useLocation, useNavigate } from "react-router-dom";

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Extract state properties with fallback defaults to prevent layout crashes
  const {
    totalMarks = 0,
    obtainedMarks = 0,
    correctAnswersCount = 0,
    wrongAnswersCount = 0,
    percentage = 0,
    passStatus = "FAIL",
    title = "Quiz Session"
  } = location.state || {};

  const isPassed = passStatus === "PASS";

  return (
    <div className="page-shell">
      <div className="glass-card result-card">
        <p className="eyebrow">Performance report</p>
        <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.7rem" }}>{title} Results</h2>

        <div className="result-badge pass">{passStatus}</div>
        <div className="result-score">{percentage}%</div>
        <p style={{ color: "#cbd5e1", marginBottom: "1rem" }}>
          You completed the quiz and received a clear performance summary.
        </p>

        <div className="result-grid">
          <div className="stat-box">
            <span>Total Marks</span>
            <strong>{totalMarks}</strong>
          </div>
          <div className="stat-box">
            <span>Obtained Marks</span>
            <strong>{obtainedMarks}</strong>
          </div>
          <div className="stat-box">
            <span>Correct Answers</span>
            <strong>{correctAnswersCount}</strong>
          </div>
          <div className="stat-box">
            <span>Wrong Answers</span>
            <strong>{wrongAnswersCount}</strong>
          </div>
        </div>

        <button onClick={() => navigate("/")} className="button-primary">
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Result;