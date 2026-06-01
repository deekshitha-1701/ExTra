import { CATEGORIES } from "../data/constants";
import { fmt } from "../utils/helpers";
import BudgetBar from "./BudgetBar";
function BudgetsView({
  budgets,
  catExpenses,
  styles,
  muted,
  accent,
}) {
  return (    <div>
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
  }

export default BudgetsView;