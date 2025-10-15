import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchCoins } from "../features/cryptoSlice";

const CryptoList = () => {
  const dispatch = useDispatch();
  const { coins, loading, error } = useSelector((state) => state.crypto);
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchCoins());
  }, [dispatch]);

  const filteredCoins = coins.filter((coin) =>
    coin.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ padding: 20 }}>
      <h2>Top Cryptocurrencies</h2>
      <input
        type="text"
        placeholder="Search coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 20, padding: 8 }}
      />

      <table width="100%" border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Coin</th>
            <th>Price ($)</th>
            <th>24h Change (%)</th>
            <th>Market Cap</th>
          </tr>
        </thead>
        <tbody>
          {filteredCoins.slice(0, 10).map((coin) => (
            <tr key={coin.id}>
              <td>
                <img src={coin.image} alt={coin.name} width="24" /> {coin.name}
              </td>
              <td>{coin.current_price.toLocaleString()}</td>
              <td style={{ color: coin.price_change_percentage_24h > 0 ? "green" : "red" }}>
                {coin.price_change_percentage_24h.toFixed(2)}
              </td>
              <td>{coin.market_cap.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CryptoList;
