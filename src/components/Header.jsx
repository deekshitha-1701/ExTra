import { useState } from "react";

function Header({
  styles,
  muted,
  handleLogout,
}) {

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const [budgets, setBudgets] = useState(
  currentUser?.budgets || {
    "Food & Dining": 0,
    Transportation: 0,
    Shopping: 0,
    "Bills & Utilities": 0,
    Entertainment: 0,
  }
);

  return (
    <div style={styles.header}>
      <div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Welcome back,{" "}
          {currentUser?.name || "User"}! 👋
        </div>

        <div
          style={{
            fontSize: 12,
            color: muted,
          }}
        >
          Here's what's happening with your finances today.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 18,
          }}
        >
          🌙
        </button>

        <button
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 18,
          }}
        >
          🔔
        </button>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 14px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer",
            background: "#E24B4A",
            color: "white",
            fontWeight: 600,
          }}
        >
          Logout
        </button>

        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#3a2a5a",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 18,
            cursor: "pointer",
          }}
        >
          👩
        </div>
      </div>
    </div>
  );
}

export default Header;