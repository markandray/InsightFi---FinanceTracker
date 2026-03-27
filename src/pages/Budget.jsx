import { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { useBudget } from "../hooks/useBudget";
import { formatINR } from "../utils/currencyFormatter";
import { toast } from "react-toastify";
import BudgetCard from "../components/BudgetCard";

export default function Budget() {
  const { updateBudget } = useFinance();
  const { totalExpenses, percentUsed, monthlyBudget, netBalance } = useBudget();
  const [input, setInput] = useState(monthlyBudget);

  const handleSave = () => { updateBudget({ monthlyBudget: Number(input) }); toast.success("Budget updated!"); };
  const remaining = monthlyBudget - totalExpenses;
  const barColor = percentUsed > 90 ? "#f43f5e" : percentUsed > 70 ? "#f97316" : "#22c55e";

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Budget Tracking</h2>

      {/* BudgetCard component used here */}
      <BudgetCard />

      <div style={styles.card}>
        <h3 style={styles.sub}>Update Monthly Budget</h3>
        <div style={{ display: "flex", gap: 10 }}>
          <input style={styles.input} type="number" value={input} onChange={e => setInput(e.target.value)} />
          <button style={styles.btn} onClick={handleSave}>Save</button>
        </div>
      </div>

      <div style={styles.card}>
        <h3 style={styles.sub}>This Month Breakdown</h3>
        <div style={styles.grid}>
          {[
            { label: "Budget", value: formatINR(monthlyBudget), color: "#3b82f6" },
            { label: "Spent", value: formatINR(totalExpenses), color: "#f43f5e" },
            { label: "Remaining", value: formatINR(remaining), color: remaining >= 0 ? "#22c55e" : "#f43f5e" },
            { label: "Net Balance", value: formatINR(netBalance), color: "#8b5cf6" },
          ].map(({ label, value, color }) => (
            <div key={label} style={styles.stat}>
              <p style={styles.statLabel}>{label}</p>
              <p style={{ ...styles.statValue, color }}>{value}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#64748b", marginBottom: 6 }}>
            <span>{percentUsed}% used</span><span>{formatINR(remaining)} left</span>
          </div>
          <div style={styles.bar}><div style={{ ...styles.fill, width: `${Math.min(percentUsed, 100)}%`, background: barColor }} /></div>
          {percentUsed > 90 && <p style={{ color: "#f43f5e", fontSize: 13, marginTop: 8 }}>⚠️ You're close to or over your budget!</p>}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: 700, margin: "0 auto", padding: "24px 16px" },
  heading: { fontSize: 24, fontWeight: 700, color: "var(--text-primary)", marginBottom: 20 },
  card: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 24, marginBottom: 20 },
  sub: { fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 14 },
  input: { flex: 1, padding: "9px 12px", borderRadius: 8, border: "1px solid var(--border)", fontSize: 15, background: "var(--input-bg)", color: "var(--text-primary)" },
  btn: { background: "#3b82f6", color: "#fff", border: "none", borderRadius: 8, padding: "9px 20px", cursor: "pointer", fontWeight: 600 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 14 },
  stat: { background: "var(--stat-bg)", borderRadius: 10, padding: "14px 16px" },
  statLabel: { fontSize: 12, color: "var(--text-secondary)", marginBottom: 4 },
  statValue: { fontSize: 20, fontWeight: 700 },
  bar: { height: 12, background: "var(--stat-bg)", borderRadius: 99, overflow: "hidden" },
  fill: { height: "100%", borderRadius: 99, transition: "width 0.4s" },
};