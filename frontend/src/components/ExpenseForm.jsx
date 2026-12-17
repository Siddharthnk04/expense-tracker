import { useState } from "react";
import axios from "axios";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

function ExpenseForm({ categories, onExpenseAdded }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenseDate, setExpenseDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [notes, setNotes] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!categoryId) {
      setError("Please select a category.");
      return;
    }

    try {
      await axios.post(
        `${API_BASE}/api/expenses?categoryId=${categoryId}`,
        {
          title: title.trim(),
          amount: parseFloat(amount),
          expenseDate,
          notes: notes.trim() || null,
        }
      );

      setTitle("");
      setAmount("");
      setNotes("");
      setCategoryId("");
      onExpenseAdded();
    } catch (err) {
      setError("Failed to save expense. Check that the backend is running.");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Expense</h2>
      {error && <p className="error">{error}</p>}

      <input
        type="text"
        placeholder="Title (e.g., Coffee)"
        maxLength={50}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="number"
        step="0.01"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />

      <input
        type="date"
        value={expenseDate}
        onChange={(e) => setExpenseDate(e.target.value)}
        required
      />

      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        required
      >
        <option value="">-- Select Category --</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Notes (optional)"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <button type="submit">Add Expense</button>
    </form>
  );
}

export default ExpenseForm;
