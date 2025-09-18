import React from "react";
import HomePage from "./pages/home";
import { Routes, Route, Link } from "react-router";
import AboutPage from "./pages/about";
import Header from "./components/Header";
import NotFoundPage from "./pages/not-found";
import CoinDetailPage from "./pages/coin-details";


const API_URL = import.meta.env.VITE_COINS_API_URL;

const currencySymbols = {
  usd: "$",
  cad: "C$",
  eur: "€",
  gbp: "£",
  php: "₱",
}
  function App() {
    const [coins, setCoins] = React.useState([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState(null);
    const [currency, setCurrency] = React.useState("usd");
    const [limit, setLimit] = React.useState(10);
    const [filter, setFilter] = React.useState("");
    const [sortBy, setSortBy] = React.useState("market_cap_desc");

    React.useEffect(() => {
      async function fetchCoins() {
        try {
          const response = await fetch(
            `${API_URL}?vs_currency=${currency}&order=${sortBy}&per_page=${limit}&page=1&sparkline=false`
          );
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          setCoins(data);
        } catch (err) {
          setError(err.message);
          console.error("Failed to fetch coins:", err);
        } finally {
          setLoading(false);
        }
      }
      fetchCoins();
    }, [currency, limit]);

    return (
      <>
        <Header Link={Link} />
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                coins={coins}
                setCoins={setCoins}
                loading={loading}
                setLoading={setLoading}
                error={error}
                setError={setError}
                currency={currency}
                setCurrency={setCurrency}
                filter={filter}
                setFilter={setFilter}
                limit={limit}
                setLimit={setLimit}
                sortBy={sortBy}
                setSortBy={setSortBy}
                currencySymbols={currencySymbols}
              />
            }
          />

          <Route path="/about" element={<AboutPage Link={Link} />} />
          <Route
            path="/coin-details/:id"
            element={
              <CoinDetailPage
                currency={currency}
                currencySymbols={currencySymbols}
              />
            }
          />
          <Route
            path="*"
            element={<NotFoundPage currencySymbols={currencySymbols} />}
          />
        </Routes>
      </>
    );
  };

export default App;
