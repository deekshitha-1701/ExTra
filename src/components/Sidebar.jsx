{/* Sidebar */}
import { NAV_ITEMS } from "../data/constants";
function Sidebar({
  activeNav,
  setActiveNav,
  styles,
  border,
  accent,
  muted,
}) {
  return (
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
        {/* <div style={{ margin: "0 14px 16px", background: "#1a1a4a", borderRadius: 12, padding: 16 }}>
          <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 4 }}>🚀 Track. Analyze. Save.</div>
          <div style={{ fontSize: 11, color: muted, marginBottom: 12 }}>Take control of your finances and achieve your goals.</div>
          <button style={{ ...styles.btn, width: "100%", fontSize: 12, padding: "8px 12px" }}>Upgrade to Pro</button>
        </div> */}
      </div>
        );
}

export default Sidebar;