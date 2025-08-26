import React from "react";

function Navbar({ cartCount, setPage, user, setUser }) {
  return (
    <nav className="navbar">
      <h1>GadgetStore</h1>
      <div className="nav-actions">
        {user && (
          <>
            <button onClick={() => setPage("home")}>Home</button>
            <button onClick={() => setPage("products")}>Products</button>
            <button onClick={() => setPage("checkout")}>
              Cart ({cartCount})
            </button>
            <button onClick={() => setUser(null)}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;