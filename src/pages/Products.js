import React, { useState } from "react";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";

const productData = [
  // Laptops
  { id: 1, name: "MacBook Pro 16”", price: 2499, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mbp16-spacegray-select-202301" },
  { id: 2, name: "MacBook Air M2", price: 1199, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/macbook-air-midnight-select-20220606" },
  { id: 3, name: "Dell XPS 15", price: 1499, image: "https://i.dell.com/sites/csimages/Video_Imagery/all/xps-15-9520-laptop.jpg" },
  { id: 4, name: "HP Spectre x360", price: 1399, image: "https://ssl-product-images.www8-hp.com/digmedialib/prodimg/lowres/c08293206.png" },
  { id: 5, name: "Lenovo ThinkPad X1 Carbon", price: 1699, image: "https://p2-ofp.static.pub/medias/bWFzdGVyfHJvb3R8MTU3Nzg2fGltYWdlL3BuZ3xoZDYvaGM2LzEzODU3ODI0MjI0NDMwLnBuZ3xmODZmYzQ4NWIwMzA2NDg2ZTM0YTg2M2FhMWJjODUyNzAwYzY0OGIzY2FiZDY3N2UxZTg2YzYzN2I1YjVkYzJi" },

  // Phones
  { id: 6, name: "iPhone 14 Pro Max", price: 1099, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-deeppurple" },
  { id: 7, name: "iPhone SE (2023)", price: 449, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-se-black-select-202203" },
  { id: 8, name: "Samsung Galaxy S23 Ultra", price: 1199, image: "https://images.samsung.com/is/image/samsung/p6pim/levant/2302/gallery/levant-galaxy-s23-s918-sm-s918bzkeegy-534331340?$650_519_PNG$" },
  { id: 9, name: "Google Pixel 7 Pro", price: 899, image: "https://store.google.com/product/images/phone_pixel_7_pro_1.png" },
  { id: 10, name: "OnePlus 11", price: 799, image: "https://image01.oneplus.net/ebp/202301/09/1-m00-46-df-cpgm7gmhflkahff1aavhswpr0zy152.png" },

  // Tablets
  { id: 11, name: "iPad Pro 12.9", price: 1099, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-pro-12-11-select-202212" },
  { id: 12, name: "iPad Air", price: 699, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/ipad-air-select-202203" },
  { id: 13, name: "Samsung Galaxy Tab S8", price: 799, image: "https://images.samsung.com/is/image/samsung/p6pim/levant/2202/gallery/levant-galaxy-tab-s8-wifi-sm-x700nzaaegy-thumb-531934951" },
  { id: 14, name: "Microsoft Surface Pro 9", price: 999, image: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/Surface-Pro-9-Platinum-SQ3" },

  // Smartwatches
  { id: 15, name: "Apple Watch Ultra", price: 799, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQE53ref_VW_34FR+watch-case-49-titanium-ultra_VW_34FR+watch-face-49-trail-ultra_VW_34FR" },
  { id: 16, name: "Samsung Galaxy Watch 5", price: 349, image: "https://images.samsung.com/is/image/samsung/p6pim/levant/2208/gallery/levant-galaxy-watch5-sm-r910nzdaegy-thumb-533197468" },
  { id: 17, name: "Fitbit Sense 2", price: 299, image: "https://static-www.fitbit.com/content/assets/fitbit/img/landing-pages/sense-2/fitbit-sense-2-device.png" },
  { id: 18, name: "Garmin Forerunner 955", price: 599, image: "https://static.garmincdn.com/en/products/010-02638-10/v/cf-lg-0048bb34-0f4c-4325-9e2f-76dd15ad4097.jpg" },

  // Headphones & Audio
  { id: 19, name: "AirPods Pro (2nd Gen)", price: 249, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83_AV1" },
  { id: 20, name: "Sony WH-1000XM5", price: 399, image: "https://m.media-amazon.com/images/I/61dE0lxxoVL._AC_SL1500_.jpg" },
  { id: 21, name: "Bose QuietComfort 45", price: 329, image: "https://assets.bose.com/content/dam/Bose_DAM/Web/consumer_electronics/global/products/headphones/qc45/product_silo_images/QC45_Black_EC_hero.psd/jcr:content/renditions/cq5dam.web.1280.1280.png" },
  { id: 22, name: "Beats Studio3", price: 349, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/beats-studio3-wireless-overear-headphones-mx422ll-a?wid=1400&hei=1400" },

  // Gaming
  { id: 23, name: "PlayStation 5", price: 499, image: "https://m.media-amazon.com/images/I/51i2MZzz3FL._SL1500_.jpg" },
  { id: 24, name: "Xbox Series X", price: 499, image: "https://m.media-amazon.com/images/I/61JGKhqxHxL._SL1500_.jpg" },
  { id: 25, name: "Nintendo Switch OLED", price: 349, image: "https://m.media-amazon.com/images/I/61-PblYntsL._SL1500_.jpg" },
  { id: 26, name: "Steam Deck", price: 399, image: "https://cdn.cloudflare.steamstatic.com/steamdeck/images/steamdeck_02.png" },

  // Accessories
  { id: 27, name: "Apple Magic Keyboard", price: 129, image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MK2A3?wid=572&hei=572&fmt=jpeg&qlt=95" },
  { id: 28, name: "Logitech MX Master 3S Mouse", price: 99, image: "https://resource.logitech.com/content/dam/logitech/en/products/mice/mx-master-3s/gallery/mx-master-3s-top-view-graphite.png" },
  { id: 29, name: "Samsung T7 Portable SSD 1TB", price: 129, image: "https://images.samsung.com/is/image/samsung/p6pim/levant/2006/gallery/levant-portable-ssd-t7-usb-3-2-1tb-mu-pc1t0t-ww-thumb-321410444" },
  { id: 30, name: "Anker PowerCore 20000mAh", price: 59, image: "https://m.media-amazon.com/images/I/71Y8r2bkLHL._AC_SL1500_.jpg" },
];

function Products({ addToCart }) {
  const [query, setQuery] = useState("");

  const filtered = productData.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="products">
      <h2>Products</h2>
      <SearchBar query={query} setQuery={setQuery} />
      <div className="product-grid">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Products;
