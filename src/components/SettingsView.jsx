import { useState } from "react";
function SettingsView({
  styles,
  muted,
  border,
  accent,
}) {

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const text = "#f0f0f0";
  const [budgets, setBudgets] = useState(
    currentUser?.budgets || {
      "Food & Dining": 0,
      Transportation: 0,
      Shopping: 0,
      "Bills & Utilities": 0,
      Entertainment: 0,
    }
  );

  const handleSaveBudgets = () => {

  const updatedUser = {
    ...currentUser,
    budgets,
  };

  const users =
    JSON.parse(
      localStorage.getItem("users")
    ) || [];

  const updatedUsers = users.map((u) =>
    u.email === currentUser.email
      ? updatedUser
      : u
  );

  localStorage.setItem(
    "users",
    JSON.stringify(updatedUsers)
  );

  localStorage.setItem(
    "currentUser",
    JSON.stringify(updatedUser)
  );

  alert("Budgets saved successfully!");
};

  return (
    <div>
      <h2
        style={{
          margin: "0 0 20px",
          fontSize: 22,
          fontWeight: 600,
        }}
      >
        Settings
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
        }}
        
      >
        {/* Profile */}
        <div style={styles.card}>
          <div
            style={{
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            Profile
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 20,
            }}
          >
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: "#2a1a4a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
              }}
            >
              👩
            </div>

            <div>
              <div style={{ fontWeight: 600 }}>
                {currentUser?.name || "User"}
              </div>

              <div
                style={{
                  fontSize: 12,
                  color: muted,
                }}
              >
                {currentUser?.email ||
                  "No Email"}
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 10 }}>
            <label
              style={{
                fontSize: 12,
                color: muted,
              }}
            >
              Display Name
            </label>

            <input
              style={{
                ...styles.input,
                marginTop: 4,
              }}
              defaultValue={
                currentUser?.name || ""
              }
            />
          </div>

          <div>
            <label
              style={{
                fontSize: 12,
                color: muted,
              }}
            >
              Email
            </label>

            <input
              style={{
                ...styles.input,
                marginTop: 4,
              }}
              defaultValue={
                currentUser?.email || ""
              }
            />
          </div>
        </div>

        {/* Preferences */}
        <div style={styles.card}>
          <div
            style={{
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            Preferences
          </div>

          {[
            {
              label: "Currency",
              value: "INR (₹)",
            },
            {
              label: "Date Format",
              value: "DD/MM/YYYY",
            },
            {
              label: "Start of Week",
              value: "Monday",
            },
          ].map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                padding: "10px 0",
                borderBottom: `1px solid ${border}`,
              }}
            >
              <span
                style={{
                  fontSize: 13,
                }}
              >
                {p.label}
              </span>

              <span
                style={{
                  fontSize: 13,
                  color: muted,
                }}
              >
                {p.value}
              </span>
            </div>
          ))}
        </div>

        {/* Notifications */}
        <div style={styles.card}>
          <div
            style={{
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            Notifications
          </div>

          {[
            "Budget alerts",
            "Transaction reminders",
            "Monthly report",
            "Security alerts",
          ].map((n, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent:
                  "space-between",
                alignItems: "center",
                padding: "10px 0",
                borderBottom:
                  i < 3
                    ? `1px solid ${border}`
                    : "none",
              }}
            >
              <span
                style={{
                  fontSize: 13,
                }}
              >
                {n}
              </span>

              <div
                style={{
                  width: 40,
                  height: 22,
                  borderRadius: 11,
                  background:
                    i % 2 === 0
                      ? accent
                      : "#333",
                  cursor: "pointer",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    background: "#fff",
                    position: "absolute",
                    top: 2,
                    left:
                      i % 2 === 0
                        ? 20
                        : 2,
                  }}
                />
              </div>
            </div>
          ))}
        </div>


        <div style={styles.card}>
  <div
    style={{
      fontWeight: 600,
      marginBottom: 16,
    }}
  >
    Budget Management
  </div>

  {Object.keys(budgets).map((category) => (
    <div
      key={category}
      style={{ marginBottom: 12 }}
    >
      <label
        style={{
          fontSize: 12,
          color: muted,
        }}
      >
        {category}
      </label>

      <input
        type="number"
        value={budgets[category]}
        onChange={(e) =>
          setBudgets((prev) => ({
            ...prev,
            [category]: Number(
              e.target.value
            ),
          }))
        }
        style={{
          ...styles.input,
          marginTop: 4,
        }}
      />
    </div>
  ))}

  <button
  onClick={handleSaveBudgets}
  style={{
    ...styles.btn,
    marginTop: 10,
  }}
>
  Save Budgets
</button>
</div>


        {/* Data Management */}
        <div style={styles.card}>
          <div
            style={{
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            Data Management
          </div>

          {[
            {
              label:
                "Export Data (CSV)",
              icon: "📤",
            },
            {
              label: "Import Data",
              icon: "📥",
            },
            {
              label: "Backup Data",
              icon: "💾",
            },
            {
              label:
                "Clear All Data",
              icon: "🗑️",
              danger: true,
            },
          ].map((a, i) => (
            <button
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                background: "none",
                border: `1px solid ${
                  a.danger
                    ? "#E24B4A33"
                    : border
                }`,
                borderRadius: 8,
                color: a.danger
                  ? "#E24B4A"
                  : text,
                padding: "10px 14px",
                width: "100%",
                cursor: "pointer",
                marginBottom: 8,
                fontSize: 13,
              }}
            >
              {a.icon} {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SettingsView;