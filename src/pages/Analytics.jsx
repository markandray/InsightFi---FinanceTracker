import SpendingPie from "../components/Charts/SpendingPie";
import MonthlyLine from "../components/Charts/MonthlyLine";
import IncomeExpenseBar from "../components/Charts/IncomeExpenseBar";

export default function Analytics() {
  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Analytics</h2>
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3 style={styles.sub}>Spending by Category</h3>
          <SpendingPie />
        </div>
        <div style={styles.card}>
          <h3 style={styles.sub}>Income vs Expenses</h3>
          <IncomeExpenseBar />
        </div>
      </div>
      <div style={styles.card}>
        <h3 style={styles.sub}>Monthly Spending Trend</h3>
        <MonthlyLine />
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: 1000, margin: "0 auto", padding: "24px 16px" },
  heading: { fontSize: 24, fontWeight: 700, color: "var(--text-primary)", marginBottom: 20 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 20, marginBottom: 20 },
  card: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: 24 },
  sub: { fontSize: 16, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16 },
};