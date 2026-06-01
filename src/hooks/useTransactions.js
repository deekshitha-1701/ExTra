import {
  useEffect,
  useMemo,
  useState,
} from "react";import { CHART_COLORS } from "../data/constants";

export function useTransactions() {

const [transactions, setTransactions] = useState(() => {
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  if (!currentUser) return [];

  return (
    JSON.parse(
      localStorage.getItem(
        `transactions_${currentUser.email}`
      )
    ) || []
  );
});  const [filterType, setFilterType] = useState("All");
  const [filterCat, setFilterCat] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [searchQ, setSearchQ] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);

  const [newTx, setNewTx] = useState({
    title: "",
    amount: "",
    category: "Food & Dining",
    type: "Expense",
    date: "2026-05-26",
  });

  const [editTx, setEditTx] = useState(null);

  const [notification, setNotification] =
    useState(null);

  const handleAdd = () => {
    if (!newTx.title || !newTx.amount) return;

    const amt =
      newTx.type === "Income"
        ? parseFloat(newTx.amount)
        : -parseFloat(newTx.amount);

    const tx = {
      ...newTx,
      id: Date.now(),
      amount: amt,
    };

    setTransactions((prev) => [tx, ...prev]);

    setNewTx({
      title: "",
      amount: "",
      category: "Food & Dining",
      type: "Expense",
      date: "2026-05-26",
    });

    setShowAddModal(false);
  };

  const handleDelete = (id) => {
    setTransactions((prev) =>
      prev.filter((t) => t.id !== id)
    );
  };

  const handleEdit = (tx) => {
    setEditTx({
      ...tx,
      amount: Math.abs(tx.amount),
    });
  };

  const filteredTx = useMemo(() => {
    return transactions
      .filter(
        (t) =>
          filterType === "All" ||
          t.type === filterType
      )
      .filter(
        (t) =>
          filterCat === "All" ||
          t.category === filterCat
      )
      .filter((t) =>
        t.title
          .toLowerCase()
          .includes(searchQ.toLowerCase())
      )
      .sort((a, b) =>
        sortBy === "date"
          ? new Date(b.date) -
            new Date(a.date)
          : Math.abs(b.amount) -
            Math.abs(a.amount)
      );
  }, [
    transactions,
    filterType,
    filterCat,
    searchQ,
    sortBy,
  ]);

  const totalIncome = useMemo(() => {
    return transactions
      .filter((t) => t.type === "Income")
      .reduce((s, t) => s + t.amount, 0);
  }, [transactions]);

  const totalExpense = useMemo(() => {
    return transactions
      .filter((t) => t.type === "Expense")
      .reduce(
        (s, t) => s + Math.abs(t.amount),
        0
      );
  }, [transactions]);

  const balance = totalIncome - totalExpense;

  const savings = totalIncome - totalExpense;

  const catExpenses = useMemo(() => {
    const map = {};

    transactions
      .filter((t) => t.type === "Expense")
      .forEach((t) => {
        map[t.category] =
          (map[t.category] || 0) +
          Math.abs(t.amount);
      });

    return Object.entries(map)
      .map(([name, value]) => ({
        name,
        value,
        color:
          CHART_COLORS[name] || "#888",
      }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const donutData = catExpenses;

  useEffect(() => {

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser")
  );

  if (!currentUser) return;

  localStorage.setItem(
    `transactions_${currentUser.email}`,
    JSON.stringify(transactions)
  );

}, [transactions]);
  return {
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
  };
}