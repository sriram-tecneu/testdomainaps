import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [workspace, setWorkspace] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const users = {
    tecneuralai: "1234",
    htcai: "5678",
  };

  const handleLogin = () => {
    const name =
      workspace.toLowerCase();

    if (
      users[name] &&
      users[name] === password
    ) {
      navigate(`/c/${name}`);
    } else {
      setError(
        "Invalid workspace or password"
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b)",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "380px",
          background: "#fff",
          borderRadius: "16px",
          padding: "40px",
          boxShadow:
            "0 12px 30px rgba(0,0,0,.25)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
          }}
        >
          Workspace Chat
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#666",
            marginBottom: "25px",
          }}
        >
          Sign in
        </p>

        <input
          type="text"
          placeholder="Workspace"
          value={workspace}
          onChange={(e) =>
            setWorkspace(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "10px",
            border:
              "1px solid #ddd",
          }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "10px",
            border:
              "1px solid #ddd",
          }}
        />

        {error && (
          <p
            style={{
              color: "red",
              fontSize: "14px",
              marginBottom: "15px",
            }}
          >
            {error}
          </p>
        )}

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "12px",
            background:
              "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}