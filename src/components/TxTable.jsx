import { CATEGORIES } from "../data/constants";
import { fmt } from "../utils/helpers";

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

export default TxTable;