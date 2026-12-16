import { useEffect, useState } from "react";
import axios from "axios";
import CategoryForm from "./components/CategoryForm";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import SummaryPanel from "./components/SummaryPanel";
import "./App.css";

const API_BASE = "http://localhost:8080/api";

function App() {
  const [categories, setCategories] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");

  const fetchCategories = async () => {
    const res = await axios.get(`${API_BASE}/categories`);
    setCategories(res.data);
  };

  const fetchExpenses = async (categoryId = selectedCategoryId) => {
    const url = categoryId
      ? `${API_BASE}/expenses?categoryId=${categoryId}`
      : `${API_BASE}/expenses`;
    const res = await axios.get(url);
    setExpenses(res.data);
  };

  const fetchSummary = async () => {
    const res = await axios.get(`${API_BASE}/expenses/summary`);
    setSummary(res.data);
  };

  const refreshAll = async () => {
    await Promise.all([fetchCategories(), fetchExpenses(), fetchSummary()]);
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const handleFilterChange = (categoryId) => {
    setSelectedCategoryId(categoryId);
    fetchExpenses(categoryId);
  };

  return (
    <div className="container">
      <h1>Personal Expense Tracker</h1>

      <SummaryPanel summary={summary} />

      <div className="forms-grid">
        <CategoryForm onCategoryAdded={refreshAll} />
        <ExpenseForm categories={categories} onExpenseAdded={refreshAll} />
      </div>

      <ExpenseList
        expenses={expenses}
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onFilterChange={handleFilterChange}
        onExpenseDeleted={refreshAll}
      />
    </div>
  );
}

export default App;
