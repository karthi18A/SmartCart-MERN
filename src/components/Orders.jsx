import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3001/api/orders/6a3647783a7bfa7414f2e867"
      );

      setOrders(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Orders</h1>

      {orders.map((order) => (
        <div
          key={order._id}
          style={{
            border: "1px solid gray",
            padding: "15px",
            marginBottom: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Order ID: {order._id}</h3>

          <p>Status: {order.status}</p>

          <p>Total Amount: ₹ {order.totalAmount}</p>

          <p>
            Order Date:{" "}
            {new Date(order.orderDate).toLocaleString()}
          </p>

          <h4>Products</h4>

          {order.products.map((item) => (
            <div key={item._id}>
              <p>{item.productId?.name}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Orders;