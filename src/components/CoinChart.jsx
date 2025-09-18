import React from "react";
import { Line } from "react-chartjs-2";
import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale,
  Filler,
} from "chart.js";
import "chartjs-adapter-date-fns";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  TimeScale
);

function CoinChart({ coinId, currency, currencySymbols }) {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency}&days=7`
        );
        if (!res.ok) throw new Error("Failed to fetch chart data");
        const data = await res.json();
        const prices = data.prices.map((price) => ({
          x: price[0],
          y: price[1],
        }));

        setChartData({
          datasets: [
            {
              label: `Price in ${currency.toUpperCase()}`,
              data: prices,
              fill: true,
              borderColor: "#007bff",
              backgroundColor: "rgba(0, 123, 255, 0.1)",
              pointRadius: 0,
              tension: 0.3,
            },
          ],
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [coinId]);

  return (
    <div>
      {loading && <p>Loading chart...</p>}
      {error && <p>Error: {error}</p>}
      {chartData && (
        <Line
          data={chartData}
          options={{
            responsive: true,
            scales: {
              x: {
                type: "time",
                time: {
                  unit: "day",
                },
              },
              y: {
                ticks: {
                  callback: (value) => `${currencySymbols[currency]}${value.toLocaleString()} `,
                },
                beginAtZero: false,
              },
            },
            plugins: {
              legend: {
                display: true,
              },
              tooltip: {
                mode: "index",
                intersect: false,
              },
            },
          }}
        />
      )}
    </div>
  );
}

export default CoinChart;
