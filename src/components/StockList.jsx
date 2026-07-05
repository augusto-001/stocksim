import StockItem from "./StockItem.jsx";

const StockList = ({ stocks, stockPrices, handleAction, updatePrices }) => (
  <div className="stock-list">
    <h2>Available Stocks</h2>
    {stocks.map((stock, index) => (
      <StockItem
        key={stock.symbol}
        stock={stock}
        price={stockPrices[index]}
        index={index}
        handleAction={handleAction}
      />
    ))}
    <button className="btn-update" onClick={updatePrices}>
      Pass Time (Update Prices)
    </button>
  </div>
);

export default StockList;