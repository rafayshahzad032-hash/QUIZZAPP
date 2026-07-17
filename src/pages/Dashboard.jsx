// src/pages/Dashboard.jsx
import { useNavigate } from "react-router-dom";
import { quizData } from "../data/quizData";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="page-shell">
      <section className="dashboard-hero glass-card">
        <div>
          <p className="eyebrow">Smart practice mode</p>
          <h1 className="hero-title">Welcome back, ready to challenge yourself?</h1>
          <p className="hero-subtitle">
            Logged in as <span style={{ color: "#818cf8" }}>{user?.email}</span>
          </p>
        </div>
        <div className="hero-actions">
          <span className="hero-user">{user?.email}</span>
        </div>
      </section>

      <div className="section-heading">
        <h2>Select a topic</h2>
        <p>Pick a module and start a fresh quiz session.</p>
      </div>

      <div className="topic-grid">
        {Object.keys(quizData).map((key) => {
          const currentTopic = quizData[key];
          return (
            <div
              key={key}
              onClick={() => navigate(`/quiz/${key}`)}
              className="topic-card"
            >
              <div className="topic-card__accent" />
              <div className="topic-card__icon">{currentTopic.icon}</div>
              <h3>{currentTopic.title}</h3>
              <p>{currentTopic.questions.length} objective questions</p>
              <div className="topic-card__footer">
                <span>Start quiz</span>
                <span>→</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Dashboard;