import React, { useState } from "react";

function AuthForm({ setUser }) {
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setUser({ email });
    }
  };

  return (
    <form className="auth-form" onSubmit={handleLogin}>
      <h2>Login / Sign Up</h2>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button type="submit">Continue</button>
    </form>
  );
}

export default AuthForm;