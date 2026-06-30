import { fmt } from "../utils/helpers";
function ReportsView({
  transactions,
  totalIncome,
  totalExpense,
  savings,
  catExpenses,
  budgets,
  styles,
  muted,
}) {
  return (    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600 }}>Reports</h2>
      <div style={{ display: "grid", gridTemplateColumns:
  window.innerWidth < 768
    ? "1fr"
    : "1fr 1fr", gap: 20 }}>
        {[
          { title: "Monthly Summary", icon: "📋" },
          { title: "Category Report", icon: "📊" },
          { title: "Income Report", icon: "💰" },
          { title: "Budget Report", icon: "🎯" },
        ].map((r, i) => (
          <div key={i} style={{ ...styles.card, cursor: "pointer" }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>{r.icon}</div>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>{r.title}</div>
            <div style={{ fontSize: 12, color: muted, marginBottom: 14 }}>May 2026 · All categories</div>
            <table style={{ width: "100%", fontSize: 12 }}>
              {i === 0 && <>
                <tr><td style={{ color: muted, padding: "3px 0" }}>Total Income</td><td style={{ textAlign: "right", color: "#3bb065" }}>{fmt(totalIncome)}</td></tr>
                <tr><td style={{ color: muted, padding: "3px 0" }}>Total Expense</td><td style={{ textAlign: "right", color: "#E24B4A" }}>-{fmt(totalExpense)}</td></tr>
                <tr><td style={{ color: muted, padding: "3px 0" }}>Net Savings</td><td style={{ textAlign: "right", fontWeight: 600 }}>{fmt(savings)}</td></tr>
              </>}
              {i === 1 && catExpenses.slice(0, 4).map((c, j) => (
                <tr key={j}><td style={{ color: muted, padding: "3px 0" }}>{c.name}</td><td style={{ textAlign: "right" }}>{fmt(c.value)}</td></tr>
              ))}
              {i === 2 &&
  transactions
    .filter(
      (t) => t.type === "Income"
    )
    .slice(0, 4)
    .map((t, j) => (
      <tr key={j}>
        <td
          style={{
            color: muted,
            padding: "3px 0",
          }}
        >
          {t.title}
        </td>

        <td
          style={{
            textAlign: "right",
            color: "#3bb065",
          }}
        >
          {fmt(t.amount)}
        </td>
      </tr>
    ))
}
              {i === 3 && Object.entries(budgets).slice(0, 3).map(([cat, b], j) => {
                const spent = catExpenses.find(x => x.name === cat)?.value || 0;
                return <tr key={j}><td style={{ color: muted, padding: "3px 0" }}>{cat}</td><td style={{ textAlign: "right", color: spent > b ? "#E24B4A" : "#3bb065" }}>{((spent / b) * 100).toFixed(0)}%</td></tr>;
              })}
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ReportsView;