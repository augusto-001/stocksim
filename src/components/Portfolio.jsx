const Portfolio = ({ stocks, portfolio, weightedAvgPrices }) => (
  <div className="portfolio">
    <h2>Your Portfolio</h2>
    <div className="portfolio-grid">
      {stocks.map((stock, index) => {
        const owned = portfolio[index];
        const avg = weightedAvgPrices[index];
        const marketValue = owned * avg;

        return (
          <div key={stock.symbol} className="portfolio-card">
            <div className="portfolio-card-header">
              <span className="portfolio-symbol">{stock.symbol}</span>
              <span className="portfolio-name">{stock.name}</span>
            </div>
            <div className="portfolio-card-body">
              <div className="portfolio-stat">
                <span className="portfolio-label">Owned</span>
                <span className="portfolio-value">{owned}</span>
              </div>
              <div className="portfolio-stat">
                <span className="portfolio-label">Avg Price</span>
                <span className="portfolio-value">${avg?.toFixed(2)}</span>
              </div>
              <div className="portfolio-stat">
                <span className="portfolio-label">Value</span>
                <span className="portfolio-value">${marketValue.toFixed(2)}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default Portfolio;
