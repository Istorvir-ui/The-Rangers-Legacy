import React, { useState } from 'react';
import { Search, TrendingUp, DollarSign, Package, AlertCircle } from 'lucide-react';

function Trade() {
  const [systemName, setSystemName] = useState('');
  const [tradeData, setTradeData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!systemName.trim()) return;

    setLoading(true);
    setError(null);

    try {
      // Mock API call - replace with actual Inara/EDDB API
      const mockData = {
        system: systemName,
        stations: [
          {
            name: 'Jameson Memorial',
            type: 'Orbis',
            distance: '1000 Ls',
            commodities: [
              { name: 'Gold', buy: 54742, sell: 62000, profit: 7258 },
              { name: 'Platinum', buy: 56331, sell: 61000, profit: 4669 },
              { name: 'Silver', buy: 34546, sell: 42000, profit: 7454 },
              { name: 'Wine', buy: 932, sell: 6120, profit: 5188 },
              { name: 'Beryllium', buy: 40255, sell: 48000, profit: 7745 },
            ]
          }
        ]
      };

      setTimeout(() => {
        setTradeData(mockData);
        setLoading(false);
      }, 800);
    } catch (err) {
      setError('Failed to fetch trade data');
      setLoading(false);
    }
  };

  return (
    <div className="trade">
      <div className="dashboard-header">
        <h2 className="section-title">
          <span className="drow-subtitle">Bregan D'aerthe</span>
          Trade Calculator
        </h2>
      </div>

      <form onSubmit={handleSearch} className="trade-search">
        <div className="search-input-wrapper">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            value={systemName}
            onChange={(e) => setSystemName(e.target.value)}
            placeholder="Enter system name..."
            className="trade-input"
          />
        </div>
        <button type="submit" className="trade-btn" disabled={loading}>
          {loading ? 'Searching...' : 'Search Trades'}
        </button>
      </form>

      {error && (
        <div className="error-message">
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {loading && (
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Fetching market data...</p>
        </div>
      )}

      {tradeData && !loading && (
        <div className="trade-results">
          <div className="system-info">
            <h3>{tradeData.system}</h3>
            <p>{tradeData.stations.length} station(s) found</p>
          </div>

          {tradeData.stations.map((station, index) => (
            <div key={index} className="station-card">
              <div className="station-header">
                <h4>{station.name}</h4>
                <span className="station-type">{station.type}</span>
              </div>
              <p className="station-distance">{station.distance}</p>

              <div className="commodities-table">
                <div className="table-header">
                  <span>Commodity</span>
                  <span>Buy Price</span>
                  <span>Sell Price</span>
                  <span>Profit</span>
                </div>
                {station.commodities.map((commodity, cIndex) => (
                  <div key={cIndex} className="table-row">
                    <span className="commodity-name">
                      <Package size={16} />
                      {commodity.name}
                    </span>
                    <span className="buy-price">{commodity.buy.toLocaleString()} Cr</span>
                    <span className="sell-price">{commodity.sell.toLocaleString()} Cr</span>
                    <span className="profit" style={{ color: commodity.profit > 0 ? '#4ade80' : '#f87171' }}>
                      <DollarSign size={14} />
                      {commodity.profit > 0 ? '+' : ''}{commodity.profit.toLocaleString()} Cr
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="trade-tip">
            <p><strong>Tip:</strong> Data is sourced from Inara.cz and may be 1-24 hours old. Always verify before jumping.</p>
          </div>
        </div>
      )}

      {!tradeData && !loading && (
        <div className="empty-state">
          <TrendingUp size={48} className="empty-icon" />
          <h3>No trade data yet</h3>
          <p>Search for a system to see profitable trade routes</p>
        </div>
      )}
    </div>
  );
}

export default Trade;