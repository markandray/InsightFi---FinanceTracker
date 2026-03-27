import { useBudget } from "../../hooks/useBudget";
import { formatINR } from "../../utils/currencyFormatter";

export default function BudgetCard() {
  const { totalExpenses, monthlyBudget, percentUsed } = useBudget();
  const remaining = monthlyBudget - totalExpenses;
  const barColor = percentUsed > 90 ? "#f43f5e" : percentUsed > 70 ? "#f97316" : "#22c55e";

  return (
    <div style={styles.card}>
      <div style={styles.row}>
        <span style={styles.label}>Monthly Budget</span>
        <span style={styles.value}>{formatINR(monthlyBudget)}</span>
      </div>
      <div style={styles.row}>
        <span style={styles.label}>Spent</span>
        <span style={{ ...styles.value, color: "#f43f5e" }}>{formatINR(totalExpenses)}</span>
      </div>
      <div style={styles.row}>
        <span style={styles.label}>Remaining</span>
        <span style={{ ...styles.value, color: remaining >= 0 ? "#22c55e" : "#f43f5e" }}>{formatINR(remaining)}</span>
      </div>
      <div style={styles.barBg}>
        <div style={{ ...styles.barFill, width: `${Math.min(percentUsed, 100)}%`, background: barColor }} />
      </div>
      <p style={styles.percent}>{percentUsed}% of budget used</p>
    </div>
  );
}

const styles = {
  card: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px", marginBottom: 20 },
  row: { display: "flex", justifyContent: "space-between", marginBottom: 8 },
  label: { fontSize: 13, color: "var(--text-secondary)" },
  value: { fontSize: 14, fontWeight: 600, color: "var(--text-primary)" },
  barBg: { height: 8, background: "var(--stat-bg)", borderRadius: 99, overflow: "hidden", margin: "10px 0 6px" },
  barFill: { height: "100%", borderRadius: 99, transition: "width 0.4s" },
  percent: { fontSize: 12, color: "var(--text-muted)", textAlign: "right" },
};