import React from "react";
import { Link } from "react-router";

function CoinCard({coin, currency, currencySymbols}) {

    
  return (
    <Link to={`/coin-details/${coin.id}`} className="coin-card-link">
    <div className="coin-card">
      <div className="coin-header">
        <img src={coin.image} alt={coin.name} className="coin-image" />
        <div>
          <h2>{coin.name}</h2>
          <p className="symbol">{coin.symbol.toUpperCase()}</p>
        </div>  
      </div>
      <p>Price: {currencySymbols[currency]}{coin.current_price.toLocaleString()}</p>
      <p
        className={
          coin.price_change_percentage_24h >= 0 ? "positive" : "negative"
        }
      >
        {coin.price_change_percentage_24h.toFixed(2)}
      </p>
      <p>Market Cap: {currencySymbols[currency]}{coin.market_cap.toLocaleString()}</p>
    </div>
    </Link>
  );
}

export default CoinCard;
