import { useState } from "react";
function SettingsView({
  currentUser,
setCurrentUser,
  styles,
  muted,
  border,
  accent,
}) {

  const [name, setName] = useState(
  currentUser?.name || ""
);

const [email, setEmail] = useState(
  currentUser?.email || ""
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
  setCurrentUser(updatedUser);

  alert("Budgets saved successfully!");
};

const handleSaveProfile = () => {

  const updatedUser = {
    ...currentUser,
    name,
    email,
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

  alert("Profile updated!");
};
const handleExportCSV = () => {

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const transactions =
    JSON.parse(
      localStorage.getItem(
        `transactions_${currentUser.email}`
      )
    ) || [];

  if (transactions.length === 0) {
    alert("No transactions to export!");
    return;
  }

  const headers = [
    "Title",
    "Category",
    "Amount",
    "Type",
    "Date",
  ];

  const rows = transactions.map((t) => [
    t.title,
    t.category,
    t.amount,
    t.type,
    t.date,
  ]);

  const csvContent = [
    headers.join(","),
    ...rows.map((r) => r.join(",")),
  ].join("\n");

  const blob = new Blob(
    [csvContent],
    { type: "text/csv" }
  );

  const url =
    window.URL.createObjectURL(blob);

  const a =
    document.createElement("a");

  a.href = url;

  a.download = "transactions.csv";

  a.click();

  window.URL.revokeObjectURL(url);
};

const handleImportCSV = (
  event
) => {

  const file =
    event.target.files[0];

  if (!file) return;

  const reader =
    new FileReader();

  reader.onload = (e) => {

    const text = e.target.result;

    const rows =
      text.split("\n");

    const transactions =
      rows
        .slice(1)
        .filter((row) => row.trim())
        .map((row) => {

          const [
            title,
            category,
            amount,
            type,
            date,
          ] = row.split(",");

          return {
            title,
            category,
            amount:
              Number(amount),
            type,
            date,
          };
        });

    const currentUser =
      JSON.parse(
        localStorage.getItem(
          "currentUser"
        )
      );

    localStorage.setItem(
      `transactions_${currentUser.email}`,
      JSON.stringify(transactions)
    );

    alert(
      "Transactions imported successfully!"
    );

    window.location.reload();
  };

  reader.readAsText(file);
};

const handleClearData = () => {

  const confirmed = window.confirm(
    "Are you sure you want to delete all transactions?"
  );

  if (!confirmed) return;

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  localStorage.removeItem(
    `transactions_${currentUser.email}`
  );

  alert(
    "All transactions deleted successfully!"
  );

  window.location.reload();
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
          gridTemplateColumns:
  window.innerWidth < 768
    ? "1fr"
    : "1fr 1fr",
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
              value={name}
onChange={(e) =>
  setName(e.target.value)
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
            <button
  onClick={handleSaveProfile}
  style={{
    ...styles.btn,
    marginTop: 16,
  }}
>
  Save Profile
</button>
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
  label: "Export Data (CSV)",
  icon: "📤",
  action: handleExportCSV,
},
            {
  label: "Import Data",
  icon: "📥",
  action: () =>
    document
      .getElementById("csvImport")
      .click(),
},
            {
              label: "Backup Data",
              icon: "💾",
            },
            {
  label: "Clear All Data",
  icon: "🗑️",
  danger: true,
  action: handleClearData,
},
          ].map((a, i) => (
            <button
              key={i}
              onClick={a.action}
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
        <input
  id="csvImport"
  type="file"
  accept=".csv"
  onChange={handleImportCSV}
  style={{ display: "none" }}
/>
      </div>
    </div>
  );
}

export default SettingsView;