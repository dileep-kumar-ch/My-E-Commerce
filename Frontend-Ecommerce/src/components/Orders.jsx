import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function OrderSummary() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        // const response = await fetch(`http://localhost:8080/order/summary/${orderId}`);
        const response = await fetch(`http://localhost:8080/order/summary/order_RSsmhZ4H41QmYr`);

        if (!response.ok) throw new Error("Failed to fetch order");
        const data = await response.json();
        setOrder(data);
      } catch (error) {
        console.error("Error fetching order:", error);
        alert("Could not load order details");
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) return <h2 style={{ textAlign: "center", marginTop: "20px" }}>Loading...</h2>;
  if (!order) return <h2 style={{ textAlign: "center", marginTop: "20px" }}>Order not found</h2>;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "0 auto",
        minHeight: "80vh",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Order Summary</h2>
      {/* <p><strong>Order ID:</strong> {order.orderId}</p> */}


      <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "20px" }}>
        {order.items.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              gap: "15px",
              borderBottom: "1px solid #eee",
              paddingBottom: "10px",
              position: "relative",
              alignItems: "flex-start",
            }}
          >
            <img
              src={item.imageUrl}
              alt={item.name}
              style={{
                width: "120px",
                height: "120px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0 0 5px 0" }}>{item.name}</h3>
              <p style={{ margin: "0 0 5px 0", color: "#555" }}>{item.description}</p>
              <p style={{ fontWeight: "bold" }}>Price: ₹{item.price}</p>
              <p style={{ fontWeight: "bold" }}>Quantity: {item.quantity}</p>
              <p style={{ fontWeight: "bold" }}>Subtotal: ₹{item.price * item.quantity}</p>
              <p><strong>Status:</strong> {order.status}</p>
              <p><strong>Placed On:</strong> {new Date(order.createdAt).toLocaleString()}</p>
            </div>

            
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "20px",
          paddingTop: "10px",
          borderTop: "2px solid #000",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>Total Amount: ₹{order.totalAmount}</h3>
      </div>
    </div>
  );
}
