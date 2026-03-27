import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useFinance } from "../../context/FinanceContext";
import { formatINR } from "../../utils/currencyFormatter";
import { toast } from "react-toastify";

export default function TransactionCard({ transaction: t }) {
  const { deleteTransaction } = useFinance();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Delete this transaction?")) {
      deleteTransaction(t.id);
      toast.success("Transaction deleted");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.2 }}
      style={styles.card}
    >
      <div style={styles.left}>
        <span style={{ ...styles.dot, background: t.type === "income" ? "#22c55e" : "#f43f5e" }} />
        <div>
          <p style={styles.title}>
            {t.title}
            {t.recurring && <span style={styles.badge}>🔁 recurring</span>}
          </p>
          <p style={styles.meta}>{t.category} · {t.date}{t.notes ? ` · ${t.notes}` : ""}</p>
        </div>
      </div>
      <div style={styles.right}>
        <p style={{ fontWeight: 700, color: t.type === "income" ? "#22c55e" : "#f43f5e" }}>
          {t.type === "income" ? "+" : "-"}{formatINR(t.amount)}
        </p>
        <div style={styles.actions}>
          <button style={styles.editBtn} onClick={() => navigate("/transactions/new", { state: t })}>Edit</button>
          <button style={styles.deleteBtn} onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </motion.div>
  );
}

const styles = {
  card: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  left: { display: "flex", alignItems: "center", gap: 12 },
  dot: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
  title: { fontSize: 15, fontWeight: 500, color: "var(--text-primary)" },
  meta: { fontSize: 12, color: "var(--text-muted)", marginTop: 2 },
  badge: { fontSize: 11, background: "#ede9fe", color: "#7c3aed", padding: "2px 6px", borderRadius: 99, marginLeft: 6 },
  right: { textAlign: "right" },
  actions: { display: "flex", gap: 8, marginTop: 4 },
  editBtn: { fontSize: 12, padding: "4px 10px", borderRadius: 6, border: "1px solid #3b82f6", color: "#3b82f6", background: "none", cursor: "pointer" },
  deleteBtn: { fontSize: 12, padding: "4px 10px", borderRadius: 6, border: "1px solid #f43f5e", color: "#f43f5e", background: "none", cursor: "pointer" },
};