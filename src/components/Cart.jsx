import { useEffect, useState } from "react";
import axios from "axios";

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3001/api/cart/6a3647783a7bfa7414f2e867"
      );

      setCartItems(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(
        `http://localhost:3001/api/cart/${id}`
      );

      fetchCart();
    } catch (error) {
      console.log(error);
      alert("Failed To Remove Item");
    }
  };

  const placeOrder = async () => {
    try {
      await axios.post(
        "http://localhost:3001/api/orders/place",
        {
          userId: "6a3647783a7bfa7414f2e867",
        }
      );

      alert("Order Placed Successfully");

      fetchCart();
    } catch (error) {
      console.log(error);
      alert("Failed To Place Order");
    }
  };

  const totalAmount = cartItems.reduce(
    (total, item) =>
      total + item.productId.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Cart</h1>

      {cartItems.map((item) => (
        <div
          key={item._id}
          style={{
            border: "1px solid gray",
            marginBottom: "20px",
            padding: "15px",
            borderRadius: "10px",
          }}
        >
          <img
            src={item.productId.image}
            alt={item.productId.name}
            width="200"
          />

          <h3>{item.productId.name}</h3>

          <p>{item.productId.description}</p>

          <h4>₹ {item.productId.price}</h4>

          <p>Quantity: {item.quantity}</p>

          <button
            onClick={() => removeFromCart(item._id)}
          >
            Remove
          </button>
        </div>
      ))}

      <h2>Total Amount: ₹ {totalAmount}</h2>

      <button
        onClick={placeOrder}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          cursor: "pointer",
        }}
      >
        Place Order
      </button>
    </div>
  );
}

export default Cart;