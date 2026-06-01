import { useState } from "react";

function Register({
  setShowRegister,
  setIsLoggedIn,
}) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [error, setError] = useState("");

  const handleRegister = () => {

    if (!name || !email || !password) {
      setError("Please fill all fields");
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }

    if (password.length < 6) {
      setError(
        "Password must be at least 6 characters"
      );
      return;
    }

    const existingUsers =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    const userExists = existingUsers.find(
      (u) => u.email === email
    );

    if (userExists) {
      setError("Email already registered");
      return;
    }

    const newUser = {
  name,
  email,
  password,
  setupCompleted: false,
  budgets: {},
};

    localStorage.setItem(
      "users",
      JSON.stringify([
        ...existingUsers,
        newUser,
      ])
    );

    localStorage.setItem(
      "currentUser",
      JSON.stringify(newUser)
    );
setShowRegister(false);
  };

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
          Create Account ✨
        </h1>

        <p
          style={{
            color: "#9aa0b4",
            marginBottom: 30,
          }}
        >
          Start managing your finances smarter.
        </p>

        <input
          type="text"
          placeholder="Full Name"
          style={inputStyle}
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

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
          onClick={handleRegister}
        >
          Register
        </button>

        <p
          style={{
            marginTop: 20,
            textAlign: "center",
            color: "#9aa0b4",
          }}
        >
          Already have an account?{" "}
          <span
            style={{
              color: "#6c63ff",
              cursor: "pointer",
            }}
            onClick={() =>
              setShowRegister(false)
            }
          >
            Login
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

export default Register;