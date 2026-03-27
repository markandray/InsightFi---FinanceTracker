import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { MdDashboard, MdSwapHoriz, MdAddCircle, MdAccountBalance, MdBarChart, MdMenu, MdClose } from "react-icons/md";
import { useFinance } from "../context/FinanceContext";

const links = [
  { to: "/dashboard", icon: <MdDashboard />, label: "Dashboard" },
  { to: "/transactions", icon: <MdSwapHoriz />, label: "Transactions" },
  { to: "/transactions/new", icon: <MdAddCircle />, label: "Add" },
  { to: "/budget", icon: <MdAccountBalance />, label: "Budget" },
  { to: "/analytics", icon: <MdBarChart />, label: "Analytics" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useFinance();
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 640);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <nav style={{ ...styles.nav, background: "var(--nav-bg)" }}>
        <span style={styles.brand}>💰 FinanceTracker</span>

        {!isMobile && (
          <div style={styles.desktopLinks}>
            {links.map(({ to, icon, label }) => (
              <NavLink key={to} to={to}
                style={({ isActive }) => ({
                  ...styles.link,
                  color: isActive ? "var(--nav-active-text)" : "var(--nav-link)",
                  background: isActive ? "var(--nav-active-bg)" : "transparent",
                })}>
                <span style={{ fontSize: 18 }}>{icon}</span>
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Dark/Light toggle */}
          <button style={styles.themeBtn} onClick={toggleTheme} title="Toggle theme">
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {isMobile && (
            <button style={styles.hamburger} onClick={() => setOpen(o => !o)}>
              {open ? <MdClose size={24} color="#fff" /> : <MdMenu size={24} color="#fff" />}
            </button>
          )}
        </div>
      </nav>

      {isMobile && open && (
        <div style={{ ...styles.mobileMenu, background: "var(--mobile-menu-bg)" }}>
          {links.map(({ to, icon, label }) => (
            <NavLink key={to} to={to} onClick={() => setOpen(false)}
              style={({ isActive }) => ({
                ...styles.mobileLink,
                color: isActive ? "var(--nav-active-text)" : "var(--nav-link)",
                background: isActive ? "var(--nav-active-bg)" : "transparent",
              })}>
              <span style={{ fontSize: 20 }}>{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </>
  );
}

const styles = {
  nav: {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 24px", height: 60, position: "sticky", top: 0, zIndex: 100,
    width: "100%", boxSizing: "border-box",
  },
  brand: { fontWeight: 700, fontSize: 18, letterSpacing: "-0.5px", color: "#fff" },
  desktopLinks: { display: "flex", gap: 4 },
  link: {
    display: "flex", alignItems: "center", gap: 6, padding: "6px 14px",
    borderRadius: 8, textDecoration: "none", fontSize: 14, transition: "all 0.2s",
  },
  themeBtn: {
    background: "rgba(255,255,255,0.1)", border: "none", borderRadius: 8,
    padding: "6px 10px", cursor: "pointer", fontSize: 18, display: "flex",
    alignItems: "center", transition: "background 0.2s",
  },
  hamburger: {
    background: "none", border: "none", cursor: "pointer",
    padding: 4, display: "flex", alignItems: "center",
  },
  mobileMenu: {
    display: "flex", flexDirection: "column", padding: "8px 16px 16px",
    gap: 4, position: "sticky", top: 60, zIndex: 99,
    width: "100%", boxSizing: "border-box",
  },
  mobileLink: {
    display: "flex", alignItems: "center", gap: 10, padding: "10px 14px",
    borderRadius: 8, textDecoration: "none", fontSize: 15,
  },
};