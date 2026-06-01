const bg = "#0f0f1a";
const surface = "#1a1a2e";
const card = "#1e1e35";
const accent = "#6c63ff";
const muted = "#9aa0b4";
const border = "#2a2a45";
const text = "#ffffff";
export const styles = {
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