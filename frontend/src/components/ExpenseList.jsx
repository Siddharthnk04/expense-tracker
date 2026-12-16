import axios from "axios";

function ExpenseList({
  expenses,
  categories,
  selectedCategoryId,
  onFilterChange,
  onExpenseDeleted,
}) {
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/expenses/${id}`);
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
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.expenseDate}</td>
                <td>{expense.title}</td>
                <td>{expense.category?.name}</td>
                <td>{expense.notes || "-"}</td>
                <td>₹{Number(expense.amount).toFixed(2)}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(expense.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ExpenseList;
