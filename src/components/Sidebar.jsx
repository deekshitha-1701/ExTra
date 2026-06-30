import { NAV_ITEMS } from "../data/constants";

function Sidebar({
  showSidebar,
  setShowSidebar,
  activeNav,
  setActiveNav,
  styles,
  border,
  accent,
  muted,
}) {

  const isMobile =
    window.innerWidth < 768;

  return (
    <div
      style={{
        ...styles.sidebar,

        position: isMobile
          ? "fixed"
          : "relative",

        left: showSidebar
          ? 0
          : -250,

        top: 0,

        height: "100vh",

        zIndex: 2000,

        transition: "0.3s ease",

        boxShadow: isMobile
          ? "0 0 20px rgba(0,0,0,0.4)"
          : "none",
      }}
    >

      {/* Close Button */}
      {isMobile && (
        <div
          onClick={() =>
            setShowSidebar(false)
          }
          style={{
            fontSize: 24,
            cursor: "pointer",
            padding: 20,
            color: accent,
          }}
        >
          ☰
        </div>
      )}

      {/* Logo */}
      <div
        style={{
          padding: "20px 20px 16px",
          borderBottom: `1px solid ${border}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            💰
          </div>

          {!isMobile && (
            <span
              style={{
                fontWeight: 700,
                fontSize: 16,
              }}
            >
              <span
                style={{
                  color: "#fff",
                }}
              >
                Expense
              </span>

              <span
                style={{
                  color: accent,
                }}
              >
                Tracker
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav
        style={{
          flex: 1,
          padding: "12px 0",
        }}
      >
        {NAV_ITEMS.map((item) => (

          <div
            key={item}

            onClick={() => {

              setActiveNav(item);

              if (isMobile) {
                setShowSidebar(false);
              }
            }}

            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,

              padding: "10px 20px",

              cursor: "pointer",

              borderRadius: 0,

              background:
                activeNav === item
                  ? accent + "22"
                  : "none",

              borderLeft:
                activeNav === item
                  ? `3px solid ${accent}`
                  : "3px solid transparent",

              color:
                activeNav === item
                  ? accent
                  : muted,

              transition: "all 0.15s",

              fontSize: 14,
            }}
          >

            <span>
              {item}
            </span>

          </div>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;