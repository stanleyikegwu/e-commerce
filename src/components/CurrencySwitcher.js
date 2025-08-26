import React, { useEffect, useState } from "react";

const API_KEY = "0aee712d542f29c191ea71c898c72e2a"; // your ExchangeHost key

function CurrencySwitcher({ baseAmount, from, to, onCurrencyChange }) {
  const [converted, setConverted] = useState(baseAmount);

  useEffect(() => {
    async function convert() {
      try {
        const res = await fetch(
          `https://api.exchangerate.host/convert?access_key=${API_KEY}&from=${from}&to=${to}&amount=${baseAmount}`
        );
        const data = await res.json();

        if (data && data.result) {
          setConverted(data.result.toFixed(2));
        }
      } catch (err) {
        console.error("Currency conversion error:", err);
      }
    }
    if (baseAmount > 0) {
      convert();
    }
  }, [baseAmount, from, to]);

  return (
    <div className="currency-switcher">
      <h3>Total: {converted} {to}</h3>
      <label>
        Switch Currency:{" "}
        <select value={to} onChange={(e) => onCurrencyChange(e.target.value)}>
          <option value="USD">USD ($)</option>
          <option value="NGN">NGN (₦)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
        </select>
      </label>
    </div>
  );
}

export default CurrencySwitcher;