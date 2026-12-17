import { useState } from "react";
import axios from "axios";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

function ExpenseList({
  expenses,
  categories,
  selectedCategoryId,
  onFilterChange,
  onExpenseDeleted,
  onExpenseUpdated,
}) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editDate, setEditDate] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editCategoryId, setEditCategoryId] = useState("");

  const startEdit = (expense) => {
    setEditingId(expense.id);
    setEditTitle(expense.title);
    setEditAmount(expense.amount);
    setEditDate(expense.expenseDate);
    setEditNotes(expense.notes || "");
    setEditCategoryId(expense.category?.id || "");
  };

  const handleSaveEdit = async (id) => {
    try {
      await axios.put(
        `${API_BASE}/api/expenses/${id}?categoryId=${editCategoryId}`,
        {
          title: editTitle.trim(),
          amount: parseFloat(editAmount),
          expenseDate: editDate,
          notes: editNotes.trim() || null,
        }
      );
      setEditingId(null);
      onExpenseUpdated();
    } catch (err) {
      console.error("Failed to update expense:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_BASE}/api/expenses/${id}`);
      onExpenseDeleted();
    } catch (err) {
      console.error("Failed to delete expense:", err);
    }
  };

  return (
    <div className="card">
      <div className="list-header">
        <h2>Expenses</h2>
        <select
          value={selectedCategoryId}
          onChange={(e) => onFilterChange(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {expenses.length === 0 ? (
        <p>No expenses found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Title</th>
              <th>Category</th>
              <th>Notes</th>
              <th>Amount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) =>
              editingId === expense.id ? (
                <tr key={expense.id}>
                  <td>
                    <input
                      type="date"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                  </td>
                  <td>
                    <select
                      value={editCategoryId}
                      onChange={(e) => setEditCategoryId(e.target.value)}
                    >
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      step="0.01"
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                    />
                  </td>
                  <td className="action-buttons">
                    <button
                      className="save-btn"
                      onClick={() => handleSaveEdit(expense.id)}
                    >
                      Save
                    </button>
                    <button
                      className="cancel-btn"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={expense.id}>
                  <td>{expense.expenseDate}</td>
                  <td>{expense.title}</td>
                  <td>{expense.category?.name}</td>
                  <td>{expense.notes || "-"}</td>
                  <td>₹{Number(expense.amount).toFixed(2)}</td>
                  <td className="action-buttons">
                    <button
                      className="edit-btn"
                      onClick={() => startEdit(expense)}
                    >
                      Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(expense.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ExpenseList;
