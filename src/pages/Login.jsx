// src/pages/Login.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await login(email, password);
      navigate("/");
    } catch (err) {
      setError("Invalid email or password configuration.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Welcome back</p>
        <h2 className="hero-title" style={{ textAlign: "center", marginBottom: "0.3rem" }}>
          Sign in to your quiz portal
        </h2>
        <p className="hero-subtitle" style={{ textAlign: "center", marginBottom: "1.2rem" }}>
          Continue your learning journey with a polished, fast experience.
        </p>

        {error && <div className="error-pill">{error}</div>}

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <div className="form-field">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              required
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label className="form-label">Password</label>
            <input
              type="password"
              required
              className="form-input"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button disabled={loading} type="submit" className="button-primary">
            {loading ? "Authenticating..." : "Log In"}
          </button>
        </form>

        <p className="hero-subtitle" style={{ textAlign: "center", marginTop: "1rem" }}>
          Don't have an account?{" "}
          <Link to="/signup" className="small-link">
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;