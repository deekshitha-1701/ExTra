import DonutChart from "./DonutChart";
import LineChart from "./LineChart";
import { fmt } from "../utils/helpers";
function AnalyticsView({
  transactions,
  donutData,
  totalExpense,
  totalIncome,
  savings,
  catExpenses,
  styles,
  muted,
}) {
  return (    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600 }}>Analytics</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Income vs Expenses Trend</div>
          <LineChart transactions={transactions} />
        </div>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Expense Breakdown</div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 30 }}>
            <DonutChart data={donutData} total={totalExpense} />
            <div>
              {donutData.map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ width: 12, height: 12, borderRadius: 3, background: d.color }}></span>
                  <span style={{ fontSize: 12 }}>{d.name}</span>
                  <span style={{ fontSize: 12, color: muted, marginLeft: "auto" }}>{((d.value / totalExpense) * 100).toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {[
          { label: "Avg Daily Expense", value: fmt(Math.round(totalExpense / 26)), icon: "📊" },
          { label: "Highest Category", value: catExpenses[0]?.name || "–", icon: "🏆" },
          { label: "Savings Rate", value: ((savings / totalIncome) * 100).toFixed(1) + "%", icon: "💹" },
        ].map((s, i) => (
          <div key={i} style={{ ...styles.card, textAlign: "center" }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
            <div style={{ fontSize: 13, color: muted, marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnalyticsView;