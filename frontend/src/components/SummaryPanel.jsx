function SummaryPanel({ summary, selectedCategoryId, onCategoryClick }) {
  const grandTotal = summary.reduce(
    (sum, item) => sum + Number(item.totalSpent),
    0
  );

  return (
    <div className="card">
      <div className="list-header">
        <h2>Spending Summary (Click a category to filter)</h2>
        <strong>Total: ₹{grandTotal.toFixed(2)}</strong>
      </div>

      {summary.length === 0 ? (
        <p>No categories yet.</p>
      ) : (
        <div className="summary-grid">
          {summary.map((item) => {
            const spent = Number(item.totalSpent);
            const budget = item.monthlyBudget ? Number(item.monthlyBudget) : null;
            const percent = budget ? Math.min((spent / budget) * 100, 100) : 0;
            const isOverBudget = budget && spent > budget;
            const isActive = String(selectedCategoryId) === String(item.categoryId);

            return (
              <div
                key={item.categoryId}
                className={`summary-item clickable ${isActive ? "active" : ""}`}
                onClick={() =>
                  onCategoryClick(isActive ? "" : String(item.categoryId))
                }
              >
                <span>{item.categoryName}</span>
                <strong>₹{spent.toFixed(2)}</strong>

                {budget && (
                  <>
                    <small className={isOverBudget ? "over-text" : "budget-text"}>
                      {isOverBudget ? "Over budget! " : ""}
                      Budget: ₹{budget.toFixed(2)}
                    </small>
                    <div className="progress-bar">
                      <div
                        className={`progress-fill ${isOverBudget ? "over-budget" : ""}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default SummaryPanel;
