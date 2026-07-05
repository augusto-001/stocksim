import { useState } from "react";

const StockItem = ({ stock, price, index, handleAction }) => {
  const [quantity, setQuantity] = useState("");

  return (
    <div className="stock-item">
      <div>
        {stock.name} ({stock.symbol})
      </div>
      <div>Price: ${price?.toFixed(2)}</div>
      <div className="action-row">
        <input
          className="quantity-input"
          type="number"
          min="1"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />
        <button className="btn-buy" onClick={() => handleAction("buy", index, parseInt(quantity))}>
          Buy
        </button>
        <button className="btn-sell" onClick={() => handleAction("sell", index, parseInt(quantity))}>
          Sell
        </button>
      </div>
    </div>
  );
};

export default StockItem;