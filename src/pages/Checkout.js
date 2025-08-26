import React, { useState } from "react";
import CurrencySwitcher from "../components/CurrencySwitcher";

function Checkout({ cart }) {
  const [currency, setCurrency] = useState("USD");

  // base amount in USD
  const totalUSD = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Convert for Paystack (Paystack expects lowest denomination e.g. kobo/cents)
  const handlePaystack = (convertedAmount) => {
    const amountForPaystack = Math.round(convertedAmount * 100); 

    if (amountForPaystack <= 0) {
      alert("Your cart is empty or invalid amount!");
      return;
    }

    if (!window.PaystackPop) {
      alert("⚠️ Paystack SDK not loaded. Add <script src='https://js.paystack.co/v1/inline.js'></script> in index.html");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: "pk_test_a8b2f25c5393393117686144effdc5e2698d7d8f", // replace with your live key later
      email: "customer@example.com",
      amount: amountForPaystack, // kobo/cents
      currency: currency, // dynamically matches CurrencySwitcher
      callback: function (response) {
        alert("✅ Payment successful! Ref: " + response.reference);
      },
      onClose: function () {
        alert("❌ Payment window closed.");
      },
    });

    handler.openIframe();
  };

  return (
    <div className="checkout">
      <h2>Checkout</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} — {item.qty} x ${item.price} = $
                {(item.qty * item.price).toFixed(2)}
              </li>
            ))}
          </ul>

          {/* Currency Switcher */}
          <CurrencySwitcher
            baseAmount={totalUSD}
            from="USD"
            to={currency}
            onCurrencyChange={setCurrency}
          />

          {/* Pay Now Button */}
          <button
            className="pay-btn"
            onClick={() => {
              // Use the converted value displayed in CurrencySwitcher
              const displayEl = document.querySelector(
                ".currency-switcher h3"
              );
              if (displayEl) {
                const amountText = displayEl.innerText.split(" ")[1]; // grab converted number
                handlePaystack(parseFloat(amountText));
              }
            }}
          >
            Pay Now
          </button>
        </>
      )}
    </div>
  );
}

export default Checkout;
