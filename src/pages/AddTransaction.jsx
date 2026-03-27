import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useFinance } from "../context/FinanceContext";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "../utils/constants";
import { useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";

const schema = yup.object({
  title: yup.string().required("Title is required"),
  amount: yup.number().positive("Must be positive").required("Amount is required"),
  category: yup.string().required("Category is required"),
  date: yup.string().required("Date is required"),
  type: yup.string().required(),
  notes: yup.string(),
  recurring: yup.boolean(),
});

export default function AddTransaction() {
  const { addTransaction, updateTransaction } = useFinance();
  const navigate = useNavigate();
  const location = useLocation();
  const editing = location.state;

  const [transactionType, setTransactionType] = useState(editing?.type || "expense");

  const categories = transactionType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { type: "expense", recurring: false, date: new Date().toISOString().split("T")[0] },
  });

  const watchedType = watch("type");

  useEffect(() => {
    if (editing) reset(editing);
  }, [editing]);

  useEffect(() => {
    setTransactionType(watchedType);
    setValue("category", ""); // reset category when type changes
  }, [watchedType]);

  const onSubmit = (data) => {
    if (editing) {
      updateTransaction(editing.id, data);
      toast.success("Transaction updated!");
    } else {
      addTransaction(data);
      toast.success("Transaction added!");
    }
    navigate("/transactions");
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>{editing ? "Edit Transaction" : "Add Transaction"}</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={styles.form}>

        <Field label="Title" error={errors.title?.message}>
          <input style={styles.input} {...register("title")} placeholder="e.g. Monthly salary" />
        </Field>

        <Field label="Amount (₹)" error={errors.amount?.message}>
          <input style={styles.input} type="number" {...register("amount")} placeholder="0" />
        </Field>

        {/* Type selector — styled as toggle buttons */}
        <Field label="Type" error={errors.type?.message}>
          <div style={styles.typeRow}>
            {["expense", "income"].map(t => (
              <label key={t} style={{ ...styles.typeBtn, ...(watchedType === t ? (t === "income" ? styles.incomeActive : styles.expenseActive) : {}) }}>
                <input type="radio" value={t} {...register("type")} style={{ display: "none" }} />
                {t === "income" ? "⬆ Income" : "⬇ Expense"}
              </label>
            ))}
          </div>
        </Field>

        {/* Category — changes based on type */}
        <Field label="Category" error={errors.category?.message}>
          <select style={styles.input} {...register("category")}>
            <option value="">Select category</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Date" error={errors.date?.message}>
          <input style={styles.input} type="date" {...register("date")} />
        </Field>

        <Field label="Notes">
          <textarea style={{ ...styles.input, resize: "vertical" }} {...register("notes")} rows={3} placeholder="Optional notes..." />
        </Field>

        <label style={styles.checkRow}>
          <input type="checkbox" {...register("recurring")} />
          <span style={{ fontSize: 14 }}>Mark as recurring</span>
        </label>

        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          <button type="submit" style={styles.submitBtn}>{editing ? "Update" : "Add Transaction"}</button>
          <button type="button" style={styles.cancelBtn} onClick={() => navigate("/transactions")}>Cancel</button>
        </div>

      </form>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 13, fontWeight: 500, color: "#374151", display: "block", marginBottom: 6 }}>{label}</label>
      {children}
      {error && <p style={{ color: "#f43f5e", fontSize: 12, marginTop: 4 }}>{error}</p>}
    </div>
  );
}

const styles = {
  page: { maxWidth: 560, margin: "0 auto", padding: "24px 16px" },
  heading: { fontSize: 24, fontWeight: 700, color: "var(--text-primary)", marginBottom: 24 },
  form: { background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 28 },
  input: { width: "100%", padding: "9px 12px", borderRadius: 8, border: "1px solid var(--border)", fontSize: 14, boxSizing: "border-box", background: "var(--input-bg)", color: "var(--text-primary)" },
  typeRow: { display: "flex", gap: 10 },
  typeBtn: { flex: 1, textAlign: "center", padding: "9px 0", borderRadius: 8, border: "1px solid var(--border)", cursor: "pointer", fontSize: 14, fontWeight: 500, color: "var(--text-secondary)", userSelect: "none", background: "var(--input-bg)" },
  expenseActive: { background: "#fff1f2", border: "1px solid #f43f5e", color: "#f43f5e" },
  incomeActive: { background: "#f0fdf4", border: "1px solid #22c55e", color: "#22c55e" },
  checkRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 16, cursor: "pointer", color: "var(--text-primary)" },
  submitBtn: { flex: 1, background: "#3b82f6", color: "#fff", border: "none", borderRadius: 8, padding: "10px 0", fontWeight: 600, fontSize: 15, cursor: "pointer" },
  cancelBtn: { flex: 1, background: "var(--stat-bg)", color: "var(--text-primary)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 0", fontWeight: 600, fontSize: 15, cursor: "pointer" },
};