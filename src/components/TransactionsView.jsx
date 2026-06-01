import TxTable from "./TxTable";
import { CATEGORIES } from "../data/constants";
function TransactionsView({
  filteredTx,
  searchQ,
  setSearchQ,
  filterType,
  setFilterType,
  filterCat,
  setFilterCat,
  sortBy,
  setSortBy,
  styles,
  muted,
  border,
  handleDelete,
  handleEdit,
  setShowAddModal,
}) {
  return (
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
  }

export default TransactionsView;