import React, { useEffect, useState } from "react";
import StockList from "./components/StockList.jsx";
import Portfolio from "./components/Portfolio.jsx";
import TransactionLog from "./components/TransactionLog.jsx";
import MoneyDisplay from "./components/MoneyDisplay.jsx";
import "./App.css";

const stocksData = [
  { name: "TechCorp", symbol: "TC", base_price: 100, volatility: 5 },
  { name: "HealthCo", symbol: "HC", base_price: 75, volatility: 4 },
  { name: "GreenEnergy", symbol: "GE", base_price: 50, volatility: 3 },
  { name: "RetailGiant", symbol: "RG", base_price: 200, volatility: 8 },
];

const LOCAL_STORAGE_KEY = "stockSimulatorData";

function App() {
  const [money, setMoney] = useState(1000);
  const [portfolio, setPortfolio] = useState([0, 0, 0, 0]);
  const [weightedAvgPrices, setWeightedAvgPrices] = useState([0, 0, 0, 0]);
  const [stockPrices, setStockPrices] = useState(stocksData.map(s => s.base_price));
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState("");

  // Carregar do localStorage
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      const data = JSON.parse(saved);
      setMoney(data.money);
      setPortfolio(data.portfolio);
      setWeightedAvgPrices(data.weightedAvgPrices);
      setStockPrices(data.stockPrices);
      setTransactions(data.transactions);
    }
  }, []);

  // Salvar no localStorage
  const saveData = (newData) => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
  };

  const handleAction = (action, index, quantity) => {
    if (!quantity || quantity <= 0) return;

    let newMoney = money;
    const newPortfolio = [...portfolio];
    const newWeightedAvg = [...weightedAvgPrices];
    const newTransactions = [...transactions];
    const stockPrice = stockPrices[index];

    if (action === "buy" && newMoney >= stockPrice * quantity) {
      newMoney -= stockPrice * quantity;

      const totalQty = newPortfolio[index] + quantity;
      const newAvg =
        totalQty > 0
          ? (newPortfolio[index] * newWeightedAvg[index] + quantity * stockPrice) / totalQty
          : 0;

      newPortfolio[index] = totalQty;
      newWeightedAvg[index] = newAvg;

      newTransactions.push({
        type: "buy",
        stock: stocksData[index].name,
        quantity,
        price_per_share: stockPrice,
        total: stockPrice * quantity,
        date: new Date().toISOString(),
      });

      setMessage(`You bought ${quantity} shares of ${stocksData[index].name}!`);
    } else if (action === "sell" && newPortfolio[index] >= quantity) {
      const avgPrice = newWeightedAvg[index];
      const profit = (stockPrice - avgPrice) * quantity;
      const profitPercentage = avgPrice > 0 ? (profit / (avgPrice * quantity)) * 100 : 0;

      newMoney += stockPrice * quantity;
      newPortfolio[index] -= quantity;

      if (newPortfolio[index] === 0) newWeightedAvg[index] = 0;

      newTransactions.push({
        type: "sell",
        stock: stocksData[index].name,
        quantity,
        price_per_share: stockPrice,
        total: stockPrice * quantity,
        profit_percentage: profitPercentage.toFixed(2),
        date: new Date().toISOString(),
      });

      setMessage(`You sold ${quantity} shares of ${stocksData[index].name}!`);
    } else {
      setMessage("Invalid transaction.");
      return;
    }

    setMoney(newMoney);
    setPortfolio(newPortfolio);
    setWeightedAvgPrices(newWeightedAvg);
    setTransactions(newTransactions);

    saveData({
      money: newMoney,
      portfolio: newPortfolio,
      weightedAvgPrices: newWeightedAvg,
      stockPrices,
      transactions: newTransactions,
    });
  };

  const updatePrices = () => {
    const newPrices = stockPrices.map((price, index) => {
      const vol = stocksData[index].volatility;
      const change = Math.floor(Math.random() * (2 * vol + 1)) - vol; // -vol..+vol
      return Math.max(1, price + change);
    });
    setStockPrices(newPrices);
    setMessage("Stock prices have been updated.");

    saveData({
      money,
      portfolio,
      weightedAvgPrices,
      stockPrices: newPrices,
      transactions,
    });
  };

  const resetData = () => {
    const resetMoney = 1000;
    const resetPortfolio = [0, 0, 0, 0];
    const resetWeightedAvg = [0, 0, 0, 0];
    const resetTransactions = [];

    setMoney(resetMoney);
    setPortfolio(resetPortfolio);
    setWeightedAvgPrices(resetWeightedAvg);
    setTransactions(resetTransactions);
    setMessage("Data has been reset.");

    saveData({
      money: resetMoney,
      portfolio: resetPortfolio,
      weightedAvgPrices: resetWeightedAvg,
      stockPrices,
      transactions: resetTransactions,
    });
  };

  return (
    <div className="app-container">
      <h1>Stock Market Simulator</h1>
      <div className="header-bar">
        <MoneyDisplay money={money} />
        <button className="reset-btn" onClick={resetData}>Reset</button>
      </div>
      <div className="main-section">
        <StockList
          stocks={stocksData}
          stockPrices={stockPrices}
          handleAction={handleAction}
          updatePrices={updatePrices}
        />
        <Portfolio
          stocks={stocksData}
          portfolio={portfolio}
          weightedAvgPrices={weightedAvgPrices}
        />
      </div>
      {message && <div className="message">{message}</div>}
      <TransactionLog transactions={transactions} />
    </div>
  );
}

export default App;