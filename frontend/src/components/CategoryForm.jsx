import { useState } from "react";
import axios from "axios";

const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:8080").replace(/\/+$/, "");

function CategoryForm({ onCategoryAdded }) {
  const [name, setName] = useState("");
  const [monthlyBudget, setMonthlyBudget] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await axios.post(`${API_BASE}/api/categories`, {
        name: name.trim(),
        monthlyBudget: monthlyBudget ? parseFloat(monthlyBudget) : null,
      });

      setName("");
      setMonthlyBudget("");
      onCategoryAdded();
    } catch (err) {
      setError("Could not add category. Make sure the name is unique.");
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Add Category</h2>
      {error && <p className="error">{error}</p>}

      <input
        type="text"
        placeholder="Category name (e.g., Shopping)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="number"
        step="0.01"
        placeholder="Monthly budget (optional)"
        value={monthlyBudget}
        onChange={(e) => setMonthlyBudget(e.target.value)}
      />

      <button type="submit">Add Category</button>
    </form>
  );
}

export default CategoryForm;
