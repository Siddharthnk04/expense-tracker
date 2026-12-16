function SummaryPanel({ summary }) {
  const grandTotal = summary.reduce(
    (sum, item) => sum + Number(item.totalSpent),
    0
  );

  return (
    <div className="card">
      <div className="list-header">
        <h2>Spending Summary</h2>
        <strong>Total: ₹{grandTotal.toFixed(2)}</strong>
      </div>

      {summary.length === 0 ? (
        <p>No categories yet.</p>
      ) : (
        <div className="summary-grid">
          {summary.map((item) => (
            <div key={item.categoryName} className="summary-item">
              <span>{item.categoryName}</span>
              <strong>₹{Number(item.totalSpent).toFixed(2)}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SummaryPanel;
