import { CATEGORIES } from "../data/constants";
import { fmt } from "../utils/helpers";
import BudgetBar from "./BudgetBar";
function CategoriesView({
  transactions,
  catExpenses,
  budgets,
  styles,
  muted,
}) {
  return (    <div>
      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 600 }}>Categories</h2>
      <div style={{ display: "grid",gridTemplateColumns:
  window.innerWidth < 768
    ? "1fr"
    : "1fr 1fr", gap: 16 }}>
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
  }

export default CategoriesView;