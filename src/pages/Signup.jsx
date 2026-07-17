// src/pages/Signup.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError("");
      setLoading(true);
      await signup(email, password);
      navigate("/"); // Redirects to Dashboard upon success
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <p className="eyebrow">Start fresh</p>
        <h2 className="hero-title" style={{ textAlign: "center", marginBottom: "0.3rem" }}>
          Create your account
        </h2>
        <p className="hero-subtitle" style={{ textAlign: "center", marginBottom: "1.2rem" }}>
          Join the platform and challenge yourself across multiple topics.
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
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="hero-subtitle" style={{ textAlign: "center", marginTop: "1rem" }}>
          Already have an account?{" "}
          <Link to="/login" className="small-link">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;