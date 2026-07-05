const MoneyDisplay = ({ money }) => (
  <div className="money">
    ${money.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
  </div>
);

export default MoneyDisplay;