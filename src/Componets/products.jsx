import React, { useEffect, useState } from "react";

function products() {
  // This is your toy-basket to store products
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Mom (your code) goes to the shop (API) when component loads
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())        // Convert the response into JSON
      .then((data) => {
        // data is like { products: [ ... ], total: ..., ... }
        setProducts(data.products);    // Put only the products in your basket
      })
      .catch((err) => {
        console.error("Oops, error fetching:", err);
      });
  }, []); // [] means run this only once when component mounts

  return (
    <div>
      <h1>Products from DummyJSON</h1>
      {products.map((prod) => (
        <div key={prod.id}>
          <h2>{prod.title}</h2>
          <p>Price: ${prod.price}</p>
          <p>{prod.description}</p>
          {prod.images && prod.images.length > 0 && (
            <img
              src={prod.images[0]}
              alt={prod.title}
              width="100"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default products;
