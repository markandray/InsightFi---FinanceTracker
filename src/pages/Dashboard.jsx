import { useBudget } from "../hooks/useBudget";
import { useFinance } from "../context/FinanceContext";
import { formatINR } from "../utils/currencyFormatter";
import { EXPENSE_COLORS } from "../utils/constants";
import { useNavigate } from "react-router-dom";
import CurrencyWidget from "../components/CurrencyWidget";

export default function Dashboard() {
  const { totalIncome, totalExpenses, netBalance, percentUsed, monthlyBudget } = useBudget();
  const { transactions } = useFinance();
  const navigate = useNavigate();

  const categoryTotals = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});
  const topCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0];
  const recent = transactions.slice(0, 5);

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Dashboard</h2>

      {/* Summary Cards */}
      <div style={styles.grid}>
        {[
          { label: "Total Income", value: formatINR(totalIncome), color: "#22c55e" },
          { label: "Total Expenses", value: formatINR(totalExpenses), color: "#f43f5e" },
          { label: "Net Balance", value: formatINR(netBalance), color: netBalance >= 0 ? "#3b82f6" : "#f97316" },
          { label: "Top Category", value: topCategory ? topCategory[0] : "—", color: topCategory ? EXPENSE_COLORS[topCategory[0]] || "#8b5cf6" : "#8b5cf6" },
        ].map(({ label, value, color }) => (
          <div key={label} style={styles.card}>
            <p style={styles.cardLabel}>{label}</p>
            <p style={{ ...styles.cardValue, color }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Budget Progress */}
      <div style={styles.section}>
        <h3 style={styles.subheading}>Monthly Budget — {formatINR(monthlyBudget)}</h3>
        <div style={styles.progressBg}>
          <div style={{ ...styles.progressFill, width: `${Math.min(percentUsed, 100)}%`, background: percentUsed > 90 ? "#f43f5e" : percentUsed > 70 ? "#f97316" : "#22c55e" }} />
        </div>
        <p style={styles.progressLabel}>{percentUsed}% used · {formatINR(monthlyBudget - totalExpenses)} remaining</p>
      </div>

      {/* Recent Transactions */}
      <div style={styles.section}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={styles.subheading}>Recent Transactions</h3>
          <button style={styles.linkBtn} onClick={() => navigate("/transactions")}>View all →</button>
        </div>
        {recent.length === 0 ? <p style={styles.empty}>No transactions yet.</p> : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {recent.map(t => (
              <div key={t.id} style={styles.txRow}>
                <div>
                  <p style={styles.txTitle}>{t.title} {t.recurring && <span style={styles.badge}>recurring</span>}</p>
                  <p style={styles.txMeta}>{t.category} · {t.date}</p>
                </div>
                <p style={{ fontWeight: 600, color: t.type === "income" ? "#22c55e" : "#f43f5e" }}>
                  {t.type === "income" ? "+" : "-"}{formatINR(t.amount)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
      <CurrencyWidget totalExpenses={totalExpenses} totalIncome={totalIncome} />
    </div>
  );
}

const styles = {
  page: { maxWidth: 900, margin: "0 auto", padding: "24px 16px" },
  heading: { fontSize: 24, fontWeight: 700, marginBottom: 20, color: "var(--text-primary)" },
  subheading: { fontSize: 16, fontWeight: 600, marginBottom: 12, color: "var(--text-primary)" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 16, marginBottom: 24 },
  card: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "16px 20px" },
  cardLabel: { fontSize: 13, color: "var(--text-secondary)", marginBottom: 6 },
  cardValue: { fontSize: 22, fontWeight: 700 },
  section: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px", marginBottom: 20 },
  progressBg: { height: 10, background: "var(--stat-bg)", borderRadius: 99, overflow: "hidden", marginBottom: 8 },
  progressFill: { height: "100%", borderRadius: 99, transition: "width 0.4s" },
  progressLabel: { fontSize: 13, color: "var(--text-secondary)" },
  txRow: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: "var(--stat-bg)", borderRadius: 8 },
  txTitle: { fontSize: 14, fontWeight: 500, color: "var(--text-primary)" },
  txMeta: { fontSize: 12, color: "var(--text-muted)", marginTop: 2 },
  badge: { fontSize: 10, background: "#ede9fe", color: "#7c3aed", padding: "2px 6px", borderRadius: 99, marginLeft: 6 },
  empty: { color: "var(--text-muted)", fontSize: 14 },
  linkBtn: { background: "none", border: "none", color: "#3b82f6", cursor: "pointer", fontSize: 13 },
};