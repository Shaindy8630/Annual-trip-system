import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginByIdentityNumber } from "../services/api";

function LoginPage({ onLoginSuccess }) {
  const [identityNumber, setIdentityNumber] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setError("");
      setLoading(true);

      const result = await loginByIdentityNumber(identityNumber);

      sessionStorage.setItem("loggedInUser", JSON.stringify(result.data));
      onLoginSuccess(result.data);

      navigate("/app/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page-container">
      <div className="card">
        <h1 className="page-title">התחברות למערכת</h1>
        <p className="subtitle">כניסה למורות בלבד</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">תעודת זהות</label>
            <input
              className="form-input"
              type="text"
              value={identityNumber}
              onChange={(event) => setIdentityNumber(event.target.value)}
            />
          </div>

          <div className="center-button">
            <button className="primary-button" type="submit" disabled={loading}>
              {loading ? "מתחבר..." : "התחבר"}
            </button>
          </div>
        </form>

        {error && <p className="message-error">{error}</p>}
      </div>
    </div>
  );
}

export default LoginPage;