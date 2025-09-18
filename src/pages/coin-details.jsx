import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Spinner from "../components/Spinner";
import CoinChart from "../components/CoinChart";

function CoinDetailPage({ currency, currencySymbols }) {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showMoreDesc, setShowMoreDesc] = useState(false);
  const [showMoreCategories, setShowMoreCategories] = useState(false);

  useEffect(() => {
    const fetchCoin = async () => {
      try {
        const res = await fetch(`https://api.coingecko.com/api/v3/coins/${id}`);
        if (!res.ok) throw new Error("Failed to fetch coin details");
        const data = await res.json();
        console.log(data);
        setCoin(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoin();
  }, [id]);
  return (
    <div>
      {loading && <Spinner />}
      {error && <p>Error: {error}</p>}
      {coin && !loading && !error && (
        <div className="coin-details-container">
          <h1 className="coin-details-title ">
            {coin.name} ({coin.symbol.toUpperCase()})
          </h1>
          <img
            src={coin.image.large}
            alt={coin.name}
            className="coin-details-image"
          />

          <div className="coin-details-description">
            <div
              className={`desc-content${showMoreDesc ? " expanded" : ""}`}
              style={{
                maxHeight: showMoreDesc ? "1000px" : "72px",
                overflow: "hidden",
                transition: "max-height 0.5s ease",
              }}
            >
              <p>
                {showMoreDesc
                  ? coin.description.en
                  : coin.description.en.split(". ")[0] + "..."}
              </p>
            </div>
            <p
              onClick={() => setShowMoreDesc(!showMoreDesc)}
              style={{ marginTop: "5px", color: "blue", cursor: "pointer" }}
            >
              {!showMoreDesc ? "Show More" : "Show Less"}
            </p>
          </div>

          <div className="coin-details-info">
            <h3>Rank: #{coin.market_cap_rank}</h3>
            <h3>
              Current Price:{" "}
              <span
                style={{
                  color:
                    coin.market_data.current_price.usd >=
                    coin.market_data.high_24h.usd
                      ? "#4caf50"
                      : "#f44336",
                }}
              >
                {currencySymbols[currency]}
                {coin.market_data.current_price[currency]?.toLocaleString()}
              </span>
            </h3>
            <h4>
              Market Cap: {currencySymbols[currency]}
              {coin.market_data.market_cap[currency]?.toLocaleString()}
            </h4>
            <h4>
              24h High: {currencySymbols[currency]}
              {coin.market_data.high_24h[currency].toLocaleString()}
            </h4>
            <h4>
              24h Low: {currencySymbols[currency]}
              {coin.market_data.low_24h[currency].toLocaleString()}
            </h4>
            <h4>
              24h Price Change: ${coin.market_data.price_change_24h.toFixed(2)}{" "}
              ({coin.market_data.price_change_percentage_24h.toFixed(2)}%)
            </h4>
            <h4>
              Circulating Supply:{" "}
              {coin.market_data.circulating_supply.toLocaleString()}
            </h4>
            <h4>
              Total Supply:{" "}
              {coin.market_data.total_supply?.toLocaleString() || "N/A"}
            </h4>
            <h4>
              All Time High: {currencySymbols[currency]}
              {coin.market_data.ath[currency]?.toLocaleString()} on{" "}
              {new Date(
                coin.market_data.ath_date[currency]
              ).toLocaleDateString()}
            </h4>
            <h4>
              All Time Low: {currencySymbols[currency]}
              {coin.market_data.atl[currency]?.toLocaleString()} on{" "}
              {new Date(
                coin.market_data.ath_date[currency]
              ).toLocaleDateString()}
            </h4>
            <h4>
              Last Updated: {new Date(coin.last_updated).toLocaleDateString()}
            </h4>
          </div>

          <CoinChart coinId={id} currency={currency} currencySymbols={currencySymbols}/>

          <div className="coin-details-links">
            {coin.links.homepage[0] && (
              <p>
                {" "}
                🌐{" "}
                <a
                  href={coin.links.homepage[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {" "}
                  Website
                </a>
              </p>
            )}

            {coin.links.blockchain_site[0] && (
              <p>
                🧩{" "}
                <a
                  href={coin.links.blockchain_site[0]}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Blockchain Explorer
                </a>
              </p>
            )}

            {coin.categories && (
              <>
                <p>
                  Categories:{" "}
                  {!showMoreCategories
                    ? coin.categories.slice(0, 3).join(", ")
                    : coin.categories.join(", ")}
                </p>
                <a
                  onClick={() => setShowMoreCategories(!showMoreCategories)}
                  style={{ color: "blue", cursor: "pointer" }}
                >
                  {!showMoreCategories ? "Show More" : "Show Less"}
                </a>
              </>
            )}
          </div>

          <Link to="/">Go back home</Link>
        </div>
      )}
    </div>
  );
}

export default CoinDetailPage;
