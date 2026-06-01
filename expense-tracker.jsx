import { useState, useEffect, useRef, useMemo } from "react";

const CATEGORIES = [
  { name: "Food & Dining", icon: "🍴", color: "#E24B4A" },
  { name: "Transportation", icon: "🚗", color: "#378ADD" },
  { name: "Shopping", icon: "🛍️", color: "#EF9F27" },
  { name: "Bills & Utilities", icon: "💡", color: "#7F77DD" },
  { name: "Entertainment", icon: "⚡", color: "#1D9E75" },
  { name: "Income", icon: "💰", color: "#3bb065" },
  { name: "Others", icon: "📦", color: "#888780" },
];

const INITIAL_TRANSACTIONS = [
  { id: 1, title: "Lunch with friends", category: "Food & Dining", type: "Expense", amount: -850, date: "2026-05-26" },
  { id: 2, title: "Salary", category: "Income", type: "Income", amount: 58750, date: "2026-05-25" },
  { id: 3, title: "Uber to office", category: "Transportation", type: "Expense", amount: -320, date: "2026-05-24" },
  { id: 4, title: "Amazon Shopping", category: "Shopping", type: "Expense", amount: -1650, date: "2026-05-23" },
  { id: 5, title: "Electricity Bill", category: "Bills & Utilities", type: "Expense", amount: -1230, date: "2026-05-22" },
  { id: 6, title: "Netflix", category: "Entertainment", type: "Expense", amount: -649, date: "2026-05-21" },
  { id: 7, title: "Groceries", category: "Food & Dining", type: "Expense", amount: -2100, date: "2026-05-20" },
  { id: 8, title: "Bus Pass", category: "Transportation", type: "Expense", amount: -500, date: "2026-05-19" },
  { id: 9, title: "Birthday Gift", category: "Shopping", type: "Expense", amount: -1200, date: "2026-05-18" },
  { id: 10, title: "Freelance Project", category: "Income", type: "Income", amount: 12000, date: "2026-05-15" },
  { id: 11, title: "Internet Bill", category: "Bills & Utilities", type: "Expense", amount: -999, date: "2026-05-14" },
  { id: 12, title: "Movie Tickets", category: "Entertainment", type: "Expense", amount: -600, date: "2026-05-13" },
  { id: 13, title: "Restaurant Dinner", category: "Food & Dining", type: "Expense", amount: -1800, date: "2026-05-12" },
  { id: 14, title: "Auto Repair", category: "Transportation", type: "Expense", amount: -3500, date: "2026-05-10" },
  { id: 15, title: "Clothes", category: "Shopping", type: "Expense", amount: -2770, date: "2026-05-08" },
];

const CHART_COLORS = {
  "Food & Dining": "#E24B4A",
  "Transportation": "#378ADD",
  "Shopping": "#EF9F27",
  "Bills & Utilities": "#7F77DD",
  "Entertainment": "#1D9E75",
  "Others": "#888780",
};

function fmt(n) {
  return "₹" + Math.abs(n).toLocaleString("en-IN");
}

function DonutChart({ data, total }) {
  const size = 180, cx = 90, cy = 90, r = 70, stroke = 28;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const slices = data.map((d) => {
    const pct = d.value / total;
    const dash = pct * circ;
    const gap = circ - dash;
    const s = { ...d, dash, gap, offset, pct };
    offset += dash;
    return s;
  });
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {slices.map((s, i) => (
        <circle
          key={i}
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={s.color}
          strokeWidth={stroke}
          strokeDasharray={`${s.dash} ${s.gap}`}
          strokeDashoffset={-s.offset + circ / 4}
          style={{ transition: "all 0.5s ease" }}
        />
      ))}
      <text x={cx} y={cy - 8} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="600">{fmt(total)}</text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill="#aaa" fontSize="11">Total</text>
    </svg>
  );
}

function LineChart({ transactions }) {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const incomeByDay = {}, expByDay = {};
  transactions.forEach((t) => {
    const d = parseInt(t.date.split("-")[2]);
    if (t.type === "Income") incomeByDay[d] = (incomeByDay[d] || 0) + t.amount;
    else expByDay[d] = (expByDay[d] || 0) + Math.abs(t.amount);
  });
  const maxVal = Math.max(...days.map(d => Math.max(incomeByDay[d] || 0, expByDay[d] || 0)), 10000);
  const W = 400, H = 160, padL = 40, padB = 24, padT = 10, padR = 10;
  const innerW = W - padL - padR, innerH = H - padB - padT;
  const xPos = (d) => padL + ((d - 1) / 30) * innerW;
  const yPos = (v) => padT + innerH - (v / maxVal) * innerH;

  const buildPath = (obj) => {
    const pts = days.map(d => [xPos(d), yPos(obj[d] || 0)]);
    return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  };

  const buildArea = (obj, fill) => {
    const pts = days.map(d => [xPos(d), yPos(obj[d] || 0)]);
    const top = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
    return `${top} L${xPos(31)},${yPos(0)} L${xPos(1)},${yPos(0)} Z`;
  };

  const yTicks = [0, maxVal * 0.25, maxVal * 0.5, maxVal * 0.75, maxVal].reverse();

  return (
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: "visible" }}>
      {yTicks.map((v, i) => (
        <g key={i}>
          <line x1={padL} x2={W - padR} y1={yPos(v)} y2={yPos(v)} stroke="#333" strokeWidth="0.5" strokeDasharray="3,3" />
          <text x={padL - 4} y={yPos(v) + 4} textAnchor="end" fill="#666" fontSize="9">{v >= 1000 ? Math.round(v / 1000) + "K" : v}</text>
        </g>
      ))}
      {[1, 6, 11, 16, 21, 26, 31].map(d => (
        <text key={d} x={xPos(d)} y={H - 6} textAnchor="middle" fill="#666" fontSize="9">{d} May</text>
      ))}
      <defs>
        <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1D9E75" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#1D9E75" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E24B4A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#E24B4A" stopOpacity="0.02" />
        </linearGradient>
      </defs>
      <path d={buildArea(incomeByDay)} fill="url(#incGrad)" />
      <path d={buildArea(expByDay)} fill="url(#expGrad)" />
      <path d={buildPath(incomeByDay)} fill="none" stroke="#1D9E75" strokeWidth="2" />
      <path d={buildPath(expByDay)} fill="none" stroke="#E24B4A" strokeWidth="2" />
    </svg>
  );
}

function BudgetBar({ spent, budget, color }) {
  const pct = Math.min((spent / budget) * 100, 100);
  const over = spent > budget;
  return (
    <div style={{ background: "#2a2a3a", borderRadius: 4, height: 6, width: "100%", overflow: "hidden" }}>
      <div style={{ width: pct + "%", height: "100%", background: over ? "#E24B4A" : color, borderRadius: 4, transition: "width 0.5s" }} />
    </div>
  );
}

const NAV_ITEMS = ["Dashboard", "Transactions", "Analytics", "Categories", "Budgets", "Reports", "Settings"];
const NAV_ICONS = ["grid", "swap-horizontal", "chart-bar", "tag", "wallet", "file-text", "settings"];

export default function ExpenseTracker() {
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [filterType, setFilterType] = useState("All");
  const [filterCat, setFilterCat] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [searchQ, setSearchQ] = useState("");
  const [darkMode, setDarkMode] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTx, setNewTx] = useState({ title: "", amount: "", category: "Food & Dining", type: "Expense", date: "2026-05-26" });
  const [editTx, setEditTx] = useState(null);
  const [budgets] = useState({
    "Food & Dining": 15000,
    "Transportation": 8000,
    "Shopping": 7000,
    "Bills & Utilities": 5000,
    "Entertainment": 4000,
  });
  const [notification, setNotification] = useState(null);

  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 2500);
  };

  const totalIncome = useMemo(() => transactions.filter(t => t.type === "Income").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpense = useMemo(() => transactions.filter(t => t.type === "Expense").reduce((s, t) => s + Math.abs(t.amount), 0), [transactions]);
  const balance = totalIncome - totalExpense;
  const savings = totalIncome - totalExpense;

  const catExpenses = useMemo(() => {
    const map = {};
    transactions.filter(t => t.type === "Expense").forEach(t => {
      map[t.category] = (map[t.category] || 0) + Math.abs(t.amount);
    });
    return Object.entries(map).map(([name, value]) => ({ name, value, color: CHART_COLORS[name] || "#888" })).sort((a, b) => b.value - a.value);
  }, [transactions]);

  const filteredTx = useMemo(() => {
    return transactions
      .filter(t => filterType === "All" || t.type === filterType)
      .filter(t => filterCat === "All" || t.category === filterCat)
      .filter(t => t.title.toLowerCase().includes(searchQ.toLowerCase()))
      .sort((a, b) => sortBy === "date" ? new Date(b.date) - new Date(a.date) : Math.abs(b.amount) - Math.abs(a.amount));
  }, [transactions, filterType, filterCat, searchQ, sortBy]);

  const handleAdd = () => {
    if (!newTx.title || !newTx.amount) return;
    const amt = newTx.type === "Income" ? parseFloat(newTx.amount) : -parseFloat(newTx.amount);
    const tx = { ...newTx, id: Date.now(), amount: amt };
    setTransactions(prev => [tx, ...prev]);
    setNewTx({ title: "", amount: "", category: "Food & Dining", type: "Expense", date: "2026-05-26" });
    setShowAddModal(false);
    notify("Transaction added!");
  };

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
    notify("Transaction deleted.", "danger");
  };

  const handleEdit = (tx) => {
    setEditTx({ ...tx, amount: Math.abs(tx.amount) });
  };

  const handleEditSave = () => {
    if (!editTx.title || !editTx.amount) return;
    const amt = editTx.type === "Income" ? parseFloat(editTx.amount) : -parseFloat(editTx.amount);
    setTransactions(prev => prev.map(t => t.id === editTx.id ? { ...editTx, amount: amt } : t));
    setEditTx(null);
    notify("Transaction updated!");
  };

  const catData = catExpenses.slice(0, 6);
  const othersTotal = catExpenses.slice(6).reduce((s, c) => s + c.value, 0);
  const donutData = othersTotal > 0 ? [...catData, { name: "Others", value: othersTotal, color: "#888780" }] : catData;

  const bg = "#0f0f1a", surface = "#1a1a2e", card = "#1e1e35", border = "#2a2a45";
  const text = "#f0f0f0", muted = "#9090b0", accent = "#6c63ff";

  const styles = {
    app: { display: "flex", height: "100vh", background: bg, color: text, fontFamily: "'Segoe UI', sans-serif", fontSize: 14, overflow: "hidden" },
    sidebar: { width: 220, background: surface, borderRight: `1px solid ${border}`, display: "flex", flexDirection: "column", padding: "0", flexShrink: 0 },
    main: { flex: 1, overflow: "auto", display: "flex", flexDirection: "column" },
    header: { background: surface, borderBottom: `1px solid ${border}`, padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" },
    content: { padding: "24px 28px", flex: 1 },
    card: { background: card, borderRadius: 12, border: `1px solid ${border}`, padding: 20 },
    statCard: { background: card, borderRadius: 12, border: `1px solid ${border}`, padding: "18px 20px", display: "flex", alignItems: "center", gap: 16 },
    iconBox: (bg) => ({ width: 48, height: 48, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }),
    badge: (type) => ({
      padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
      background: type === "Income" ? "#1a3a2a" : "#3a1a1a",
      color: type === "Income" ? "#3bb065" : "#E24B4A",
    }),
    btn: { background: accent, color: "#fff", border: "none", borderRadius: 8, padding: "10px 18px", cursor: "pointer", fontWeight: 600, fontSize: 13 },
    input: { background: "#12122a", border: `1px solid ${border}`, borderRadius: 8, color: text, padding: "10px 14px", width: "100%", fontSize: 13, outline: "none", boxSizing: "border-box" },
    select: { background: "#12122a", border: `1px solid ${border}`, borderRadius: 8, color: text, padding: "9px 12px", fontSize: 13, outline: "none", cursor: "pointer" },
  };

  const renderDashboard = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>Overview</h2>
        <div style={{ background: card, border: `1px solid ${border}`, borderRadius: 8, padding: "8px 16px", fontSize: 13, color: muted, display: "flex", alignItems: "center", gap: 6 }}>
          📅 This Month ▾
        </div>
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
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 320px", gap: 20, marginBottom: 20 }}>
        <div style={styles.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <span style={{ fontWeight: 600 }}>Income vs Expenses</span>
            <div style={{ background: "#12122a", border: `1px solid ${border}`, borderRadius: 6, padding: "5px 12px", fontSize: 12, color: muted }}>This Month ▾</div>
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
                    <div style={{ fontSize: 12, color: text }}>{fmt(d.value)} <span style={{ color: muted }}>({((d.value / totalExpense) * 100).toFixed(1)}%)</span></div>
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
          <div style={{ marginTop: 20, fontWeight: 600, marginBottom: 12 }}>Top Categories</div>
          {catExpenses.slice(0, 5).map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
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

  const renderTransactions = () => (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>Transactions</h2>
        <button style={styles.btn} onClick={() => setShowAddModal(true)}>+ Add Transaction</button>
      </div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <input style={{ ...styles.input, width: 220 }} placeholder="🔍 Search..." value={searchQ} onChange={e => setSearchQ(e.target.value)} />
        <select style={styles.select} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option>All</option><option>Income</option><option>Expense</option>
        </select>
        <select style={styles.select} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          <option value="All">All Categories</option>
          {CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}
        </select>
        <select style={styles.select} value={sortBy} onChange={e => setSortBy(e.target.value)}>
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
      </div>
      <div style={styles.card}>
        <div style={{ fontSize: 13, color: muted, marginBottom: 10 }}>{filteredTx.length} transactions</div>
        <TxTable rows={filteredTx} onDelete={handleDelete} onEdit={handleEdit} styles={styles} muted={muted} border={border} />
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div>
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

  const renderCategories = () => (
    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600 }}>Categories</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
        {CATEGORIES.map((c, i) => {
          const spent = catExpenses.find(x => x.name === c.name)?.value || 0;
          const txCount = transactions.filter(t => t.category === c.name).length;
          return (
            <div key={i} style={styles.card}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <span style={{ fontSize: 24 }}>{c.icon}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: muted }}>{txCount} transactions</div>
                </div>
              </div>
              <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{fmt(spent)}</div>
              {budgets[c.name] && (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: muted, marginBottom: 6 }}>
                    <span>Budget: {fmt(budgets[c.name])}</span>
                    <span style={{ color: spent > budgets[c.name] ? "#E24B4A" : "#3bb065" }}>
                      {((spent / budgets[c.name]) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <BudgetBar spent={spent} budget={budgets[c.name]} color={c.color} />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderBudgets = () => (
    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600 }}>Budgets</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {Object.entries(budgets).map(([cat, budget], i) => {
          const spent = catExpenses.find(x => x.name === cat)?.value || 0;
          const pct = Math.min((spent / budget) * 100, 100);
          const over = spent > budget;
          const catInfo = CATEGORIES.find(c => c.name === cat);
          return (
            <div key={i} style={styles.card}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 22 }}>{catInfo?.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600 }}>{cat}</div>
                    <div style={{ fontSize: 12, color: muted }}>Monthly Budget</div>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontWeight: 700, fontSize: 16 }}>{fmt(spent)}</div>
                  <div style={{ fontSize: 12, color: muted }}>of {fmt(budget)}</div>
                </div>
              </div>
              <BudgetBar spent={spent} budget={budget} color={catInfo?.color || accent} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12 }}>
                <span style={{ color: over ? "#E24B4A" : "#3bb065" }}>{over ? "Over budget by " + fmt(spent - budget) : fmt(budget - spent) + " remaining"}</span>
                <span style={{ color: muted }}>{pct.toFixed(0)}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderReports = () => (
    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600 }}>Reports</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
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
              {i === 2 && <>
                <tr><td style={{ color: muted, padding: "3px 0" }}>Salary</td><td style={{ textAlign: "right", color: "#3bb065" }}>₹58,750</td></tr>
                <tr><td style={{ color: muted, padding: "3px 0" }}>Freelance</td><td style={{ textAlign: "right", color: "#3bb065" }}>₹12,000</td></tr>
              </>}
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

  const renderSettings = () => (
    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600 }}>Settings</h2>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Profile</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#2a1a4a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👩</div>
            <div>
              <div style={{ fontWeight: 600 }}>Deeksha</div>
              <div style={{ fontSize: 12, color: muted }}>deeksha@email.com</div>
            </div>
          </div>
          <div style={{ marginBottom: 10 }}><label style={{ fontSize: 12, color: muted }}>Display Name</label><input style={{ ...styles.input, marginTop: 4 }} defaultValue="Deeksha" /></div>
          <div><label style={{ fontSize: 12, color: muted }}>Email</label><input style={{ ...styles.input, marginTop: 4 }} defaultValue="deeksha@email.com" /></div>
        </div>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Preferences</div>
          {[
            { label: "Currency", value: "INR (₹)" },
            { label: "Date Format", value: "DD/MM/YYYY" },
            { label: "Start of Week", value: "Monday" },
          ].map((p, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: `1px solid ${border}` }}>
              <span style={{ fontSize: 13 }}>{p.label}</span>
              <span style={{ fontSize: 13, color: muted }}>{p.value}</span>
            </div>
          ))}
        </div>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Notifications</div>
          {["Budget alerts", "Transaction reminders", "Monthly report", "Security alerts"].map((n, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: i < 3 ? `1px solid ${border}` : "none" }}>
              <span style={{ fontSize: 13 }}>{n}</span>
              <div style={{ width: 40, height: 22, borderRadius: 11, background: i % 2 === 0 ? accent : "#333", cursor: "pointer", position: "relative" }}>
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", position: "absolute", top: 2, left: i % 2 === 0 ? 20 : 2, transition: "left 0.2s" }}></div>
              </div>
            </div>
          ))}
        </div>
        <div style={styles.card}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Data Management</div>
          {[
            { label: "Export Data (CSV)", icon: "📤" },
            { label: "Import Data", icon: "📥" },
            { label: "Backup Data", icon: "💾" },
            { label: "Clear All Data", icon: "🗑️", danger: true },
          ].map((a, i) => (
            <button key={i} style={{ display: "flex", alignItems: "center", gap: 10, background: "none", border: `1px solid ${a.danger ? "#E24B4A33" : border}`, borderRadius: 8, color: a.danger ? "#E24B4A" : text, padding: "10px 14px", width: "100%", cursor: "pointer", marginBottom: 8, fontSize: 13 }}>
              {a.icon} {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const views = { Dashboard: renderDashboard, Transactions: renderTransactions, Analytics: renderAnalytics, Categories: renderCategories, Budgets: renderBudgets, Reports: renderReports, Settings: renderSettings };

  return (
    <div style={styles.app}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <div style={{ padding: "20px 20px 16px", borderBottom: `1px solid ${border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>💰</div>
            <span style={{ fontWeight: 700, fontSize: 16 }}><span style={{ color: "#fff" }}>Expense</span><span style={{ color: accent }}>Tracker</span></span>
          </div>
        </div>
        <nav style={{ flex: 1, padding: "12px 0" }}>
          {NAV_ITEMS.map((item) => (
            <div key={item} onClick={() => setActiveNav(item)}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 20px", cursor: "pointer", borderRadius: 0, background: activeNav === item ? accent + "22" : "none", borderLeft: activeNav === item ? `3px solid ${accent}` : "3px solid transparent", color: activeNav === item ? accent : muted, transition: "all 0.15s", fontSize: 14 }}>
              {item}
            </div>
          ))}
        </nav>
        <div style={{ margin: "0 14px 16px", background: "#1a1a4a", borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>🚀 Track. Analyze. Save.</div>
          <div style={{ fontSize: 11, color: muted, marginBottom: 12 }}>Take control of your finances and achieve your goals.</div>
          <button style={{ ...styles.btn, width: "100%", fontSize: 12, padding: "8px 12px" }}>Upgrade to Pro</button>
        </div>
      </div>

      {/* Main */}
      <div style={styles.main}>
        {/* Header */}
        <div style={styles.header}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16 }}>Welcome back, Deeksha! 👋</div>
            <div style={{ fontSize: 12, color: muted }}>Here's what's happening with your finances today.</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18 }}>🌙</button>
            <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18 }}>🔔</button>
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#3a2a5a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, cursor: "pointer" }}>👩</div>
          </div>
        </div>
        <div style={styles.content}>
          {views[activeNav]?.()}
        </div>
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ ...styles.card, width: 420, padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontWeight: 700, fontSize: 18 }}>Add Transaction</span>
              <button style={{ background: "none", border: "none", color: muted, cursor: "pointer", fontSize: 20 }} onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <div style={{ marginBottom: 12 }}><label style={{ fontSize: 12, color: muted }}>Title</label><input style={{ ...styles.input, marginTop: 4 }} placeholder="Enter title..." value={newTx.title} onChange={e => setNewTx(p => ({ ...p, title: e.target.value }))} /></div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: muted }}>Amount</label><input type="number" style={{ ...styles.input, marginTop: 4 }} placeholder="0" value={newTx.amount} onChange={e => setNewTx(p => ({ ...p, amount: e.target.value }))} /></div>
              <div><label style={{ fontSize: 12, color: muted }}>Type</label><select style={{ ...styles.select, marginTop: 4, display: "block" }} value={newTx.type} onChange={e => setNewTx(p => ({ ...p, type: e.target.value }))}><option>Expense</option><option>Income</option></select></div>
            </div>
            <div style={{ marginBottom: 12 }}><label style={{ fontSize: 12, color: muted }}>Category</label><select style={{ ...styles.select, width: "100%", marginTop: 4 }} value={newTx.category} onChange={e => setNewTx(p => ({ ...p, category: e.target.value }))}>{CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}</select></div>
            <div style={{ marginBottom: 20 }}><label style={{ fontSize: 12, color: muted }}>Date</label><input type="date" style={{ ...styles.input, marginTop: 4 }} value={newTx.date} onChange={e => setNewTx(p => ({ ...p, date: e.target.value }))} /></div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ ...styles.btn, flex: 1, background: "#222" }} onClick={() => setShowAddModal(false)}>Cancel</button>
              <button style={{ ...styles.btn, flex: 1 }} onClick={handleAdd}>Add Transaction</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Transaction Modal */}
      {editTx && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
          <div style={{ ...styles.card, width: 420, padding: 28 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span style={{ fontWeight: 700, fontSize: 18 }}>Edit Transaction</span>
              <button style={{ background: "none", border: "none", color: muted, cursor: "pointer", fontSize: 20 }} onClick={() => setEditTx(null)}>✕</button>
            </div>
            <div style={{ marginBottom: 12 }}><label style={{ fontSize: 12, color: muted }}>Title</label><input style={{ ...styles.input, marginTop: 4 }} value={editTx.title} onChange={e => setEditTx(p => ({ ...p, title: e.target.value }))} /></div>
            <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
              <div style={{ flex: 1 }}><label style={{ fontSize: 12, color: muted }}>Amount</label><input type="number" style={{ ...styles.input, marginTop: 4 }} value={editTx.amount} onChange={e => setEditTx(p => ({ ...p, amount: e.target.value }))} /></div>
              <div><label style={{ fontSize: 12, color: muted }}>Type</label><select style={{ ...styles.select, marginTop: 4, display: "block" }} value={editTx.type} onChange={e => setEditTx(p => ({ ...p, type: e.target.value }))}><option>Expense</option><option>Income</option></select></div>
            </div>
            <div style={{ marginBottom: 12 }}><label style={{ fontSize: 12, color: muted }}>Category</label><select style={{ ...styles.select, width: "100%", marginTop: 4 }} value={editTx.category} onChange={e => setEditTx(p => ({ ...p, category: e.target.value }))}>{CATEGORIES.map(c => <option key={c.name}>{c.name}</option>)}</select></div>
            <div style={{ marginBottom: 20 }}><label style={{ fontSize: 12, color: muted }}>Date</label><input type="date" style={{ ...styles.input, marginTop: 4 }} value={editTx.date} onChange={e => setEditTx(p => ({ ...p, date: e.target.value }))} /></div>
            <div style={{ display: "flex", gap: 10 }}>
              <button style={{ ...styles.btn, flex: 1, background: "#222" }} onClick={() => setEditTx(null)}>Cancel</button>
              <button style={{ ...styles.btn, flex: 1 }} onClick={handleEditSave}>Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Notification toast */}
      {notification && (
        <div style={{ position: "fixed", bottom: 24, right: 24, background: notification.type === "danger" ? "#3a1a1a" : "#1a3a2a", border: `1px solid ${notification.type === "danger" ? "#E24B4A44" : "#3bb06544"}`, color: notification.type === "danger" ? "#E24B4A" : "#3bb065", borderRadius: 10, padding: "12px 20px", zIndex: 2000, fontWeight: 600, fontSize: 13 }}>
          {notification.type === "danger" ? "🗑️" : "✅"} {notification.msg}
        </div>
      )}
    </div>
  );
}

function TxTable({ rows, onDelete, onEdit, styles, muted, border }) {
  const getCat = (name) => CATEGORIES.find(c => c.name === name);
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ borderBottom: `1px solid ${border}`, fontSize: 12, color: muted }}>
          {["Title", "Category", "Type", "Amount", "Date", ""].map((h, i) => (
            <th key={i} style={{ textAlign: "left", padding: "8px 10px", fontWeight: 500 }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((tx) => {
          const cat = getCat(tx.category);
          return (
            <tr key={tx.id} style={{ borderBottom: `1px solid ${border}22` }}>
              <td style={{ padding: "10px 10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: cat?.color + "22", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>{cat?.icon}</div>
                  <span style={{ fontSize: 13 }}>{tx.title}</span>
                </div>
              </td>
              <td style={{ padding: "10px 10px" }}>
                <span style={{ fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: cat?.color, display: "inline-block" }}></span>
                  {tx.category}
                </span>
              </td>
              <td style={{ padding: "10px 10px" }}><span style={styles.badge(tx.type)}>{tx.type}</span></td>
              <td style={{ padding: "10px 10px", fontWeight: 600, color: tx.type === "Income" ? "#3bb065" : "#E24B4A" }}>
                {tx.type === "Income" ? "+" : "-"}{fmt(tx.amount)}
              </td>
              <td style={{ padding: "10px 10px", color: muted, fontSize: 12 }}>{new Date(tx.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</td>
              <td style={{ padding: "10px 10px" }}>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => onEdit(tx)} style={{ background: "none", border: "none", color: muted, cursor: "pointer", fontSize: 15 }} title="Edit">✏️</button>
                  <button onClick={() => onDelete(tx.id)} style={{ background: "none", border: "none", color: "#E24B4A88", cursor: "pointer", fontSize: 15 }} title="Delete">🗑️</button>
                </div>
              </td>
            </tr>
          );
        })}
        {rows.length === 0 && (
          <tr><td colSpan={6} style={{ padding: "30px", textAlign: "center", color: muted }}>No transactions found</td></tr>
        )}
      </tbody>
    </table>
  );
}
