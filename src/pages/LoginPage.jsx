import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/LoginPage.css";

const MAX_CREDENTIAL_LENGTH = 200;

function LoginPage() {
  const navigate = useNavigate();
  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const credentials = btoa(`${usernameOrEmail}:${password}`);
      const response = await axios.post(
        "https://learn.reboot01.com/api/auth/signin",
        {},
        {
          headers: {
            Authorization: `Basic ${credentials}`,
          },
        }
      );

      const token = response.data;
      if (!token || token.split(".").length !== 3) {
        throw new Error("Invalid token format received.");
      }

      localStorage.setItem("token", token);
      navigate("/profile", { replace: true });
    } catch (err) {
      let message = "Something went wrong. Please try again in a moment.";
      if (err.response?.status === 401) {
        message =
          "Your username or password is incorrect. Please check your credentials and try again.";
      } else if (err.response?.status === 500) {
        message =
          "We're experiencing technical difficulties. Please try again later.";
      } else if (!err.response) {
        message =
          "Network error. Please check your internet connection and try again.";
      }
      setError(message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <p className="login-kicker">Blaugrana access</p>
        <h1 className="brand-title">FC Barcelona Dashboard</h1>
        <p className="tagline">
          Track progress, audits, skills, and XP with matchday focus.
        </p>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email or Username</label>
            <input
              type="text"
              value={usernameOrEmail}
              maxLength={MAX_CREDENTIAL_LENGTH}
              onChange={(e) =>
                setUsernameOrEmail(e.target.value.slice(0, MAX_CREDENTIAL_LENGTH))
              }
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              maxLength={MAX_CREDENTIAL_LENGTH}
              onChange={(e) =>
                setPassword(e.target.value.slice(0, MAX_CREDENTIAL_LENGTH))
              }
              required
            />
          </div>
          <button type="submit" className="login-button">
            Enter Dashboard
          </button>
          {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
