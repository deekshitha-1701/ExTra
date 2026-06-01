import { useState } from "react";

function Login({
  setIsLoggedIn,
  setShowRegister,
  setShowSetupModal,
}) {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleLogin = () => {

    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    const existingUsers =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const matchedUser =
      existingUsers.find(
        (u) =>
          u.email === email &&
          u.password === password
      );

    if (!matchedUser) {
      setError(
        "Invalid email or password"
      );
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(matchedUser)
    );

if (!matchedUser.setupCompleted) {

  localStorage.setItem(
    "currentUser",
    JSON.stringify(matchedUser)
  );

  setShowSetupModal(true);

} else {

  localStorage.setItem(
    "currentUser",
    JSON.stringify(matchedUser)
  );

  setIsLoggedIn(true);
}  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f1a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div
        style={{
          width: 400,
          background: "#1e1e35",
          padding: 40,
          borderRadius: 24,
          border: "1px solid #2a2a45",
          boxShadow:
            "0 20px 50px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            fontSize: 32,
            marginBottom: 10,
          }}
        >
          Welcome Back 👋
        </h1>

        <p
          style={{
            color: "#9aa0b4",
            marginBottom: 30,
          }}
        >
          Login to continue tracking your finances.
        </p>

        <input
          type="email"
          placeholder="Email"
          style={inputStyle}
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          style={inputStyle}
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        {error && (
          <p
            style={{
              color: "#E24B4A",
              fontSize: 13,
              marginBottom: 12,
            }}
          >
            {error}
          </p>
        )}

        <button
          style={buttonStyle}
          onClick={handleLogin}
        >
          Login
        </button>

        <p
          style={{
            marginTop: 20,
            textAlign: "center",
            color: "#9aa0b4",
          }}
        >
          Don’t have an account?{" "}
          <span
            style={{
              color: "#6c63ff",
              cursor: "pointer",
            }}
            onClick={() =>
              setShowRegister(true)
            }
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  marginBottom: 16,
  borderRadius: 12,
  border: "1px solid #2a2a45",
  background: "#121224",
  color: "white",
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  border: "none",
  borderRadius: 12,
  background: "#6c63ff",
  color: "white",
  fontWeight: 700,
  cursor: "pointer",
  fontSize: 15,
  marginTop: 10,
};

export default Login;