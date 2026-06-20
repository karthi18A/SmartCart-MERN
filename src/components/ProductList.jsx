import { useEffect, useState } from "react";
import axios from "axios";

function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3001/api/products/all"
      );

      console.log(response.data);
      setProducts(response.data);
    } catch (error) {
      console.log("Error fetching products:", error);
    }
  };

  const addToCart = async (productId) => {
    try {
      await axios.post(
        "http://localhost:3001/api/cart/add",
        {
          userId: "6a3647783a7bfa7414f2e867",
          productId,
          quantity: 1,
        }
      );

      alert("Product Added To Cart");
    } catch (error) {
      console.log(error);
      alert("Failed To Add Product");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>SmartCart Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {products.map((product) => (
          <div
            key={product._id}
            style={{
              border: "1px solid gray",
              padding: "15px",
              borderRadius: "10px",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              width="200"
            />

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <h4>₹ {product.price}</h4>

            <p>Category: {product.category}</p>

            <p>Stock: {product.stock}</p>

            <button
              onClick={() => addToCart(product._id)}
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;