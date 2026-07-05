const TransactionLog = ({ transactions }) => {
  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hour = String(date.getHours()).padStart(2, "0");
    const minute = String(date.getMinutes()).padStart(2, "0");
    return `${day}/${month}/${year} @ ${hour}:${minute}`;
  };

  return (
    <div className="transaction-log">
      <h3>Transaction Log</h3>
      {transactions.length > 0 ? (
        <table className="transaction-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Stock</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
              <th>P/L</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, idx) => (
              <tr key={idx}>
                <td data-label="Date">{formatDateTime(t.date)}</td>
                <td data-label="Type" className={`transaction-type ${t.type}`}>
                  {t.type.toUpperCase()}
                </td>
                <td data-label="Stock">{t.stock}</td>
                <td data-label="Qty" className="text-right">{t.quantity}</td>
                <td data-label="Price" className="text-right">${t.price_per_share.toFixed(2)}</td>
                <td data-label="Total" className="text-right">${t.total.toFixed(2)}</td>
                <td data-label="P/L" className="text-center">
                  {t.profit_percentage && (
                    <span className={t.profit_percentage >= 0 ? "profit" : "loss"}>
                      {t.profit_percentage}%
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div>No transactions yet.</div>
      )}
    </div>
  );
};

export default TransactionLog;
