function BudgetBar({ spent, budget, color }) {
  const pct = Math.min((spent / budget) * 100, 100);
  const over = spent > budget;
  return (
    <div style={{ background: "#2a2a3a", borderRadius: 4, height: 6, width: "100%", overflow: "hidden" }}>
      <div style={{ width: pct + "%", height: "100%", background: over ? "#E24B4A" : color, borderRadius: 4, transition: "width 0.5s" }} />
    </div>
  );
}
export default BudgetBar;