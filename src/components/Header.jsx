import { useState } from "react";

function Header({
  setShowSidebar,
  currentUser,
  styles,
  muted,
  handleLogout,
  setActiveNav,
  darkMode,
  toggleTheme,
}){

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
      <div>{window.innerWidth < 768 && (
  <div
    onClick={() =>
      setShowSidebar(true)
    }
    style={{
      fontSize: 24,
      cursor: "pointer",
      marginRight: 12,
    }}
  >
    ☰
  </div>
)}
        <div
          style={{
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Welcome back, {currentUser?.name}! 👋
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
          gap:
  window.innerWidth < 768
    ? 8
    : 14,
        }}
      >
        <button
  onClick={toggleTheme}
  style={{
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 18,
  }}
>
  {darkMode ? "🌙" : "☀️"}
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
  onClick={() =>
    setActiveNav("Settings")
  }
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