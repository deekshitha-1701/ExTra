import TxTable from "./TxTable";
import DonutChart from "./DonutChart";
import LineChart from "./LineChart";
import { fmt } from "../utils/helpers";
import { CATEGORIES } from "../data/constants";
import BudgetBar from "./BudgetBar";

function DashboardView({
  timeFilter,
setTimeFilter,
  transactions,
  filteredTx,
  newTx,
  setNewTx,
  handleAdd,
  handleDelete,
  handleEdit,
  catExpenses,
  totalExpense,
  totalIncome,
  balance,
  savings,
  budgets,
  donutData,
  styles,
  muted,
  border,
  accent,
  setActiveNav,
}) {
  const card = "#1e1e35";
  return (    <div>
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  }}
>
  <h2
    style={{
      margin: 0,
      fontSize: 22,
      fontWeight: 600,
    }}
  >
    Overview
  </h2>

  <select
    value={timeFilter}
    onChange={(e) =>
      setTimeFilter(e.target.value)
    }
    style={{
      background: card,
      border: `1px solid ${border}`,
      borderRadius: 8,
      padding: "8px 16px",
      fontSize: 13,
      color: muted,
      outline: "none",
      cursor: "pointer",
    }}
  >
    <option>This Week</option>
    <option>This Month</option>
    <option>This Year</option>
  </select>
</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {[
          { label: "Total Balance", value: fmt(balance), change: "+12.5%", icon: "💳", bg: "#1a2a4a", pos: true },
          { label: "Total Income", value: fmt(totalIncome), change: "+8.2%", icon: "📈", bg: "#1a3a2a", pos: true },
          { label: "Total Expenses", value: fmt(totalExpense), change: "+5.4%", icon: "📉", bg: "#3a1a1a", pos: false },
          { label: "Savings", value: fmt(savings), change: "+16.7%", icon: "🐖", bg: "#2a1a3a", pos: true },
        ].map((s, i) => (
          <div key={i} style={styles.statCard}>
            <div style={styles.iconBox(s.bg)}>{s.icon}</div>
            <div>
              <div style={{ color: muted, fontSize: 12, marginBottom: 4 }}>{s.label}</div>
              <div style={{ fontSize: 22, fontWeight: 700 }}>{s.value}</div>
              <div style={{ fontSize: 11, color: s.pos ? "#3bb065" : "#E24B4A", marginTop: 2 }}>
                {s.pos ? "↑" : "↑"} {s.change} from last month
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid",gridTemplateColumns:
  window.innerWidth < 1200
    ? "1fr"
    : "1.2fr 1.8fr 1fr", gap: 20, marginBottom: 20 }}>
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontWeight: 600 }}>Income vs Expenses</span>
          </div>
          <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
            <span style={{ fontSize: 12, color: muted, display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: "#1D9E75", display: "inline-block" }}></span>Income</span>
            <span style={{ fontSize: 12, color: muted, display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: "50%", background: "#E24B4A", display: "inline-block" }}></span>Expenses</span>
          </div>
          <LineChart transactions={transactions} />
        </div>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Expenses by Category</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <DonutChart data={donutData} total={totalExpense} />
            <div style={{ flex: 1 }}>
              {donutData.map((d, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", background: d.color, flexShrink: 0 }}></span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, color: muted }}>{d.name}</div>
                    <div style={{ fontSize: 12, color: "#ffffff" }}>{fmt(d.value)} <span style={{ color: muted }}>({((d.value / totalExpense) * 100).toFixed(1)}%)</span></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Add Transaction</div>
          <input style={{ ...styles.input, marginBottom: 10 }} placeholder="Enter title..." value={newTx.title} onChange={e => setNewTx(p => ({ ...p, title: e.target.value }))} />
          <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
            <input style={{ ...styles.input, flex: 1 }} placeholder="Amount" type="number" value={newTx.amount} onChange={e => setNewTx(p => ({ ...p, amount: e.target.value }))} />
            <select style={styles.select} value={newTx.type} onChange={e => setNewTx(p => ({ ...p, type: e.target.value }))}>
              <option>Expense</option>
              <option>Income</option>
            </select>
          </div>
          <select style={{ ...styles.select, width: "100%", marginBottom: 10 }} value={newTx.category} onChange={e => setNewTx(p => ({ ...p, category: e.target.value }))}>
            {CATEGORIES.filter(c => c.name !== "Income" || newTx.type === "Income").map(c => <option key={c.name}>{c.name}</option>)}
          </select>
          <input type="date" style={{ ...styles.input, marginBottom: 14 }} value={newTx.date} onChange={e => setNewTx(p => ({ ...p, date: e.target.value }))} />
          <button style={{ ...styles.btn, width: "100%" }} onClick={handleAdd}>+ Add Transaction</button>
          {catExpenses.slice(0, 5).map((c, i) => (
            <div key={i} style={{ display: "grid",

gridTemplateColumns:
  window.innerWidth < 768
    ? "1fr"
    : "1fr 110px",

gap: 10, alignItems: "center", gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: 16 }}>{CATEGORIES.find(x => x.name === c.name)?.icon || "📦"}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13 }}>{c.name}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{fmt(c.value)}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ flex: 1 }}><BudgetBar spent={c.value} budget={budgets[c.name] || c.value * 1.2} color={c.color} /></div>
                  <span style={{ fontSize: 11, color: muted }}>{((c.value / totalExpense) * 100).toFixed(1)}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={styles.card}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <span style={{ fontWeight: 600 }}>Recent Transactions</span>
          <button style={{ background: "none", border: `1px solid ${border}`, borderRadius: 6, color: muted, padding: "5px 14px", cursor: "pointer", fontSize: 12 }} onClick={() => setActiveNav("Transactions")}>View All</button>
        </div>
        <TxTable rows={filteredTx.slice(0, 6)} onDelete={handleDelete} onEdit={handleEdit} styles={styles} muted={muted} border={border} />
      </div>
    </div>
  );

}

export default DashboardView;