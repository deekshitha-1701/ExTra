import { useState, useEffect, useRef, useMemo } from "react";
import { fmt } from "./utils/helpers";
import TxTable from "./components/TxTable";
import DonutChart from "./components/DonutChart";
import LineChart from "./components/LineChart";
import DashboardView from "./components/DashboardView";
import TransactionsView from "./components/TransactionsView";
import AnalyticsView from "./components/AnalyticsView";
import CategoriesView from "./components/CategoriesView";
import BudgetsView from "./components/BudgetsView";
import ReportsView from "./components/ReportsView";
import SettingsView from "./components/SettingsView";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { createStyles } from "./styles/appStyles";
import { useTransactions } from "./hooks/useTransactions";
import Login from "./components/Login";
import Register from "./components/Register";
import {
  CATEGORIES,
  CHART_COLORS,
  NAV_ITEMS,
  NAV_ICONS,
} from "./data/constants";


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


export default function ExpenseTracker() {
const [isLoggedIn, setIsLoggedIn] = useState(() => {
  return !!localStorage.getItem("currentUser");

});
const [showSetupModal, setShowSetupModal] = useState(false);
const [setupBudgets, setSetupBudgets] = useState({
  "Food & Dining": "",
  Transportation: "",
  Shopping: "",
  "Bills & Utilities": "",
  Entertainment: "",
});
const handleLogout = () => {
  localStorage.removeItem("currentUser");
  setIsLoggedIn(false);
};

const [showRegister, setShowRegister] = useState(false);
  const {
  transactions,
  setTransactions,
  filterType,
  setFilterType,
  filterCat,
  setFilterCat,
  sortBy,
  setSortBy,
  searchQ,
  setSearchQ,
  showAddModal,
  setShowAddModal,
  newTx,
  setNewTx,
  editTx,
  setEditTx,
  notification,
  setNotification,
  handleAdd,
  handleDelete,
  handleEdit,
  filteredTx,
  totalIncome,
  totalExpense,
  balance,
  savings,
  donutData,
  catExpenses,
} = useTransactions();
    const [activeNav, setActiveNav] = useState("Dashboard");
    const [showSidebar, setShowSidebar] =
  useState(
    window.innerWidth > 768
  );
    const [timeFilter, setTimeFilter] =
  useState("This Month");
  const [darkMode, setDarkMode] = useState(true);
  const toggleTheme = () => {
  setDarkMode((prev) => !prev);
};

  const [currentUser, setCurrentUser] =
  useState(
    JSON.parse(
      localStorage.getItem("currentUser")
    )
  );

const budgets =
  currentUser?.budgets || {
    "Food & Dining": 0,
    Transportation: 0,
    Shopping: 0,
    "Bills & Utilities": 0,
    Entertainment: 0,
  };

  const notify = (msg, type = "success") => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 2500);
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

  const bg = darkMode
  ? "#0f0f1a"
  : "#f4f4f7";

const surface = darkMode
  ? "#1a1a2e"
  : "#ffffff";

const card = darkMode
  ? "#1e1e35"
  : "#ffffff";

const border = darkMode
  ? "#2a2a45"
  : "#d1d5db";

const text = darkMode
  ? "#f0f0f0"
  : "#111827";

const muted = darkMode
  ? "#9090b0"
  : "#6b7280";

const accent = "#6c63ff";
const styles = createStyles(
  darkMode
);

  

  const views = { Dashboard: () => (
  <DashboardView
  timeFilter={timeFilter}
setTimeFilter={setTimeFilter}
    transactions={transactions}
    filteredTx={filteredTx}
    newTx={newTx}
    setNewTx={setNewTx}
    handleAdd={handleAdd}
    handleDelete={handleDelete}
    handleEdit={handleEdit}
    catExpenses={catExpenses}
    totalExpense={totalExpense}
    totalIncome={totalIncome}
    balance={balance}
    savings={savings}
    budgets={budgets}
    donutData={donutData}
    styles={styles}
    muted={muted}
    border={border}
    accent={accent}
    setActiveNav={setActiveNav}
  />
), Transactions: () => (
  <TransactionsView
    filteredTx={filteredTx}
    searchQ={searchQ}
    setSearchQ={setSearchQ}
    filterType={filterType}
    setFilterType={setFilterType}
    filterCat={filterCat}
    setFilterCat={setFilterCat}
    sortBy={sortBy}
    setSortBy={setSortBy}
    styles={styles}
    muted={muted}
    border={border}
    handleDelete={handleDelete}
    handleEdit={handleEdit}
    setShowAddModal={setShowAddModal}
  />
), Analytics: () => (
  <AnalyticsView
    transactions={transactions}
    donutData={donutData}
    totalExpense={totalExpense}
    totalIncome={totalIncome}
    savings={savings}
    catExpenses={catExpenses}
    styles={styles}
    muted={muted}
  />
), Categories: () => (
  <CategoriesView
    transactions={transactions}
    catExpenses={catExpenses}
    budgets={budgets}
    styles={styles}
    muted={muted}
  />
), Budgets: () => (
  <BudgetsView
    budgets={budgets}
    catExpenses={catExpenses}
    styles={styles}
    muted={muted}
    accent={accent}
  />
), Reports: () => (
  <ReportsView
  transactions={transactions}
    totalIncome={totalIncome}
    totalExpense={totalExpense}
    savings={savings}
    catExpenses={catExpenses}
    budgets={budgets}
    styles={styles}
    muted={muted}
  />
), Settings: () => (
  <SettingsView
  currentUser={currentUser}
setCurrentUser={setCurrentUser}
    styles={styles}
    muted={muted}
    border={border}
    accent={accent}
  />
),};

const handleSetupSave = () => {
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  const updatedUser = {
    ...currentUser,
    setupCompleted: true,
    budgets: setupBudgets,
  };

  const users =
    JSON.parse(localStorage.getItem("users")) || [];

  const updatedUsers = users.map((u) =>
    u.email === updatedUser.email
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

  setShowSetupModal(false);
  setIsLoggedIn(true);
};

if (!isLoggedIn && !showSetupModal) {
  return showRegister ? (
    <Register
      setShowRegister={setShowRegister}
      setIsLoggedIn={setIsLoggedIn}
    />
  ) : (
    <Login
      setIsLoggedIn={setIsLoggedIn}
      setShowRegister={setShowRegister}
      setShowSetupModal={setShowSetupModal}
    />
  );
}
  

  return (
    <div style={styles.app}>
      <Sidebar
      setShowSidebar={setShowSidebar}
      showSidebar={showSidebar}
  activeNav={activeNav}
  setActiveNav={setActiveNav}
  styles={styles}
  border={border}
  accent={accent}
  muted={muted}
/>

      {/* Main */}
      <div style={styles.main}>
        {/* Header */}
        <Header
        currentUser={currentUser}
  styles={styles}
  muted={muted}
  handleLogout={handleLogout}
  setActiveNav={setActiveNav}
  darkMode={darkMode}
  toggleTheme={toggleTheme}
/>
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
      {showSetupModal && (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.75)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 9999,
    }}
  >
    <div
      style={{
        width: 500,
        background: "#1e1e35",
        padding: 30,
        borderRadius: 20,
      }}
    >
      <h2>
        Welcome 👋
      </h2>

      <p style={{ color: "#9aa0b4" }}>
        Set your monthly budgets before
        continuing.
      </p>

      {Object.keys(setupBudgets).map(
        (category) => (
          <input
            key={category}
            type="number"
            placeholder={category}
            value={setupBudgets[category]}
            onChange={(e) =>
              setSetupBudgets((prev) => ({
                ...prev,
                [category]:
                  e.target.value,
              }))
            }
            style={{
              width: "100%",
              padding: 12,
              marginTop: 12,
              borderRadius: 10,
              border:
                "1px solid #2a2a45",
              background: "#121224",
              color: "white",
            }}
          />
        )
      )}

      <button
        onClick={handleSetupSave}
        style={{
          width: "100%",
          marginTop: 20,
          padding: 14,
          border: "none",
          borderRadius: 12,
          background: "#6c63ff",
          color: "white",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        Save & Continue
      </button>
    </div>
  </div>
)}
    </div>
  );
}