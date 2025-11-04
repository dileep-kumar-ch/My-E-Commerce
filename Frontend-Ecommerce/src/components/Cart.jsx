import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const userEmail = localStorage.getItem("userEmail");
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Fetch cart items
  useEffect(() => {
    if (!userEmail) return;

    const fetchCartItems = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/getCart/${userEmail}`
        );
        if (!response.ok) throw new Error("Failed to fetch cart");

        const data = await response.json();
        const itemsWithQuantity = (data.products || []).map((item) => ({
          ...item,
          quantity: 1,
        }));

        setCartItems(itemsWithQuantity);
      } catch (error) {
        console.error("Error fetching cart:", error);
        alert("Could not load cart");
      }
    };

    fetchCartItems();
  }, [userEmail]);

  // Increment / Decrement
  const handleIncrement = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrement = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Remove item
  const handleRemove = async (id) => {
    if (!userEmail) return;

    try {
      const response = await fetch("http://localhost:8080/removeFromCart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userEmail, productId: id }),
      });

      if (response.ok) {
        setCartItems((prev) => prev.filter((item) => item.id !== id));
      } else {
        const result = await response.text();
        alert("Failed to remove item: " + result);
      }
    } catch (error) {
      console.error("Error removing item:", error);
      alert("Error removing item from cart");
    }
  };

  // Calculate total
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Load Razorpay script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // ✅ Payment Handler (FINAL)
  const handlePlaceOrder = async () => {
    if (!userEmail || cartItems.length === 0) {
      alert("Cart is empty or user not logged in");
      return;
    }

    setLoading(true);

    // 1️⃣ Load Razorpay
    const isLoaded = await loadRazorpayScript();
    if (!isLoaded) {
      alert("Failed to load Razorpay SDK");
      setLoading(false);
      return;
    }

    // 2️⃣ Create Razorpay Order from backend
    const orderRes = await fetch("http://localhost:8080/payment/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userEmail,
        amount: totalAmount * 100, // in paise
      }),
    });

    if (!orderRes.ok) {
      alert("Error creating order");
      setLoading(false);
      return;
    }

    const orderData = await orderRes.json();
    const { key, orderId, amount } = orderData;

    // 3️⃣ Open Razorpay Checkout
    const options = {
      key,
      amount,
      currency: "INR",
      name: "SalesSavvy",
      description: "Order Payment",
      order_id: orderId,
      handler: async function (response) {
        // 4️⃣ Verify payment with backend
        try {
          const verifyRes = await fetch(
            "http://localhost:8080/payment/verify",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                userEmail,
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                signature: response.razorpay_signature,
              }),
            }
          );

          if (verifyRes.ok) {
            const result = await verifyRes.json();
            alert("✅ Payment successful! Order ID: " + result.orderId);
            setCartItems([]);
            navigate(`/order/summary/${result.orderId}`); // redirect to summary
          } else {
            const msg = await verifyRes.text();
            alert("❌ Payment verification failed: " + msg);
          }
        } catch (err) {
          console.error("Verification error:", err);
          alert("Error verifying payment. Please try again.");
        }
      },
      prefill: {
        email: userEmail,
        contact: "9999999999",
      },
      method: {
        upi: true, // ✅ Enable UPI
        card: true, // ✅ Allow cards
        netbanking: true, // ✅ Allow netbanking
        wallet: true, // ✅ Allow wallets (Paytm, etc.)
      },
      theme: {
        color: "#00ff95ff",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.on("payment.failed", (resp) => {
      alert("❌ Payment failed: " + resp.error.description);
    });

    rzp.open();
    setLoading(false);
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "900px",
        margin: "0 auto",
        height: "80vh",
        overflowY: "auto",
        border: "1px solid #ddd",
        borderRadius: "10px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Your Cart</h2>

      {cartItems.length === 0 ? (
        <h2>Your cart is empty</h2>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {cartItems.map((item) => (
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
              <button
                onClick={() => handleRemove(item.id)}
                style={{
                  position: "absolute",
                  top: 90,
                  right: 0,
                  backgroundColor: "#f60000",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  width: "60px",
                  height: "25px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
              >
                Remove
              </button>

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
                <p style={{ margin: "0 0 5px 0", color: "#555" }}>
                  {item.descrip}
                </p>
                <p style={{ fontWeight: "bold" }}>Price: ₹{item.price}</p>

                <div style={{ display: "flex", gap: "5px", marginTop: "5px" }}>
                  <button
                    onClick={() => handleDecrement(item.id)}
                    style={{
                      width: "30px",
                      height: "30px",
                      border: "1px solid #ccc",
                      borderRadius: "5px",
                      cursor: "pointer",
                      background: "#f5f5f5",
                    }}
                  >
                    -
                  </button>
                  <span
                    style={{
                      minWidth: "20px",
                      textAlign: "center",
                      lineHeight: "30px",
                    }}
                  >
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleIncrement(item.id)}
                    style={{
                      width: "30px",
                      height: "30px",
                      border: "1px solid #ccc",
                      borderRadius: "5px",
                      cursor: "pointer",
                      background: "#f5f5f5",
                    }}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}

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
            <h3>Total: ₹{totalAmount}</h3>
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              style={{
                backgroundColor: loading ? "#ccc" : "#ff7300",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              }}
            >
              {loading ? "Processing..." : "Place Order"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
