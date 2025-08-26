import React from "react";

function Cart({ cartItems, currency, rate }) {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  const convertedTotal = (total * rate).toFixed(2);

  const symbol = currency === "USD" ? "$" : "₦";

  return (
    <div>
      <h2>Your Cart</h2>
      {cartItems.map((item, i) => (
        <p key={i}>
          {item.name} — {symbol}
          {(item.price * rate).toFixed(2)}
        </p>
      ))}
      <h3>
        Total: {symbol}
        {convertedTotal}
      </h3>
    </div>
  );
}

export default Cart;