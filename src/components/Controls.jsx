import React from "react";
const SUPPORTED_CURRENCIES = ["usd", "cad", "eur", "gbp", "php"];

function Controls({currency, setCurrency, limit, setLimit}) {
  return (
    <div className="controls">
      <label htmlFor="currency">Currency</label>
      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        {SUPPORTED_CURRENCIES.map((curr) => (
          <option key={curr} value={curr}>
            {curr.toUpperCase()}
          </option>
        ))}
      </select>

      <label htmlFor="limit">Limit</label>

      <select value={limit} onChange={(e) => Number(setLimit(e.target.value))}>
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="50">50</option>
        <option value="100">100</option>
      </select>
    </div>
  );
}

export default Controls;
