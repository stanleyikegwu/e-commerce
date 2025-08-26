import React from "react";

const featuredProducts = [
  { 
    id: 1, 
    name: "MacBook Pro 16”", 
    price: 2499, 
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202110?wid=1808&hei=1686&fmt=jpeg&qlt=95&.v=1632788573000" 
  },
  { 
    id: 6, 
    name: "iPhone 14 Pro Max", 
    price: 1099, 
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1660803965862" 
  },
  { 
    id: 19, 
    name: "AirPods Pro (2nd Gen)", 
    price: 249, 
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MQD83?wid=572&hei=572&fmt=jpeg&qlt=95&.v=1660803965862" 
  },
  { 
    id: 23, 
    name: "PlayStation 5", 
    price: 499, 
    image: "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202110?wid=1808&hei=1686&fmt=jpeg&qlt=95&.v=1632788573000" 
  },
];

function Home() {
  return (
    <div className="home">
      <h2>Welcome to GadgetStore</h2>
      <p>Find the best laptops, phones, and gadgets here!</p>

      <h3>Featured Products</h3>
      <div className="product-grid">
        {featuredProducts.map((p) => (
          <div key={p.id} className="featured-card">
            <img src={p.image} alt={p.name} />
            <h4>{p.name}</h4>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
