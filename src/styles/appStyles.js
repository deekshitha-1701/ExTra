export const createStyles = (
  darkMode
) => {

  const bg = darkMode
    ? "#0f0f1a"
    : "#f4f4f7";

  const surface = darkMode
    ? "#1a1a2e"
    : "#ffffff";

  const card = darkMode
    ? "#1e1e35"
    : "#ffffff";

  const accent = "#6c63ff";

  const muted = darkMode
    ? "#9aa0b4"
    : "#6b7280";

  const border = darkMode
    ? "#2a2a45"
    : "#d1d5db";

  const text = darkMode
    ? "#ffffff"
    : "#111827";

  return {

    app: {
      display: "flex",
      height: "100vh",
      background: bg,
      color: text,
      fontFamily:
        "'Segoe UI', sans-serif",
      fontSize: 14,
      overflow: "hidden",
    },

    sidebar: {
  width: window.innerWidth < 768
    ? 80
    : 220,
      background: surface,
      borderRight: `1px solid ${border}`,
      display: "flex",
      flexDirection: "column",
      padding: "0",
      flexShrink: 0,
    },

    main: {
      flex: 1,
      overflow: "auto",
      display: "flex",
      flexDirection: "column",
      background: bg,
    },

    header: {
      background: surface,
      borderBottom: `1px solid ${border}`,
      padding: "14px 28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    },

    content: {
      padding: "24px 28px",
      flex: 1,
      background: bg,
    },

    card: {
      background: card,
      borderRadius: 12,
      border: `1px solid ${border}`,
      padding: 20,
      color: text,
    },

    statCard: {
      background: card,
      borderRadius: 12,
      border: `1px solid ${border}`,
      padding: "18px 20px",
      display: "flex",
      alignItems: "center",
      gap: 16,
      color: text,
    },

    iconBox: (bgColor) => ({
      width: 48,
      height: 48,
      borderRadius: 12,
      background: bgColor,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 22,
      flexShrink: 0,
    }),

    badge: (type) => ({
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: 11,
      fontWeight: 600,
      background:
        type === "Income"
          ? "#1a3a2a"
          : "#3a1a1a",
      color:
        type === "Income"
          ? "#3bb065"
          : "#E24B4A",
    }),

    btn: {
      background: accent,
      color: "#fff",
      border: "none",
      borderRadius: 8,
      padding: "10px 18px",
      cursor: "pointer",
      fontWeight: 600,
      fontSize: 13,
    },

    input: {
      background: darkMode
        ? "#12122a"
        : "#ffffff",

      border: `1px solid ${border}`,

      borderRadius: 8,

      color: text,

      padding: "10px 14px",

      width: "100%",

      fontSize: 13,

      outline: "none",

      boxSizing: "border-box",
    },

    select: {
      background: darkMode
        ? "#12122a"
        : "#ffffff",

      border: `1px solid ${border}`,

      borderRadius: 8,

      color: text,

      padding: "9px 12px",

      fontSize: 13,

      outline: "none",

      cursor: "pointer",
    },
  };
};