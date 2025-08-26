import React from "react";

function SearchBar({ query, setQuery }) {
  return (
    <input
      className="search-bar"
      type="text"
      placeholder="Search products..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}

export default SearchBar;