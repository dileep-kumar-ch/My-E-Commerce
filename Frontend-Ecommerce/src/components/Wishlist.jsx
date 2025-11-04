import { useEffect, useState } from "react";

export default function Cart() {
  // Get email from localStorage
  const userEmail = localStorage.getItem("userEmail");

  const [wishlistItems, setWishlistItems] = useState([]);

  // Fetch wishlist items from backend (using cart API for now)
  useEffect(() => {
    if (!userEmail) return;

    const fetchWishlistItems = async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/getCart/${userEmail}` // using cart URL temporarily
        );
        if (!response.ok) throw new Error("Failed to fetch wishlist");

        const data = await response.json();

        const itemsWithQuantity = (data.products || []).map((item) => ({
          ...item,
          quantity: 1, // default quantity
        }));

        setWishlistItems(itemsWithQuantity);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
        alert("Could not load wishlist");
      }
    };

    fetchWishlistItems();
  }, [userEmail]);

  // Increment / Decrement quantity
  const handleIncrement = (id) => {
    setWishlistItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrement = (id) => {
    setWishlistItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Remove item from wishlist (temporary: uses remove from cart API)
  const handleRemove = async (id) => {
    if (!userEmail) return;

    try {
      const response = await fetch("http://localhost:8080/removeFromWishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail: userEmail,
          productId: id,
        }),
      });

      const result = await response.text();
      console.log(result);

      if (response.ok) {
        setWishlistItems((prev) => prev.filter((item) => item.id !== id));
      } else {
        alert("Failed to remove item: " + result);
      }
    } catch (error) {
      console.error("Error removing item:", error);
      alert("Error removing item from wishlist");
    }
  };

  // Move all wishlist items to cart
  const handleMoveAllToCart = async () => {
    if (!userEmail || wishlistItems.length === 0) return;

    try {
      for (let item of wishlistItems) {
        await fetch("http://localhost:8080/addToCart", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userEmail: userEmail,
            productId: item.id,
          }),
        });
      }

      alert("All items moved to cart!");
      setWishlistItems([]); // clear wishlist after moving
    } catch (error) {
      console.error("Error moving items to cart:", error);
      alert("Failed to move items to cart");
    }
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
      <h2 style={{ marginBottom: "20px" }}>Your Wishlist</h2>
      {wishlistItems.length === 0 ? (
        <h2>Your wishlist is empty</h2>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {wishlistItems.map((item) => (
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
              {/* Remove Button */}
              <button
                onClick={() => handleRemove(item.id)}
                style={{
                  position: "absolute",
                  top: 90,
                  right: 0,
                  backgroundColor: "#f60000ff",
                  color: "#fff",
                  border: "none",
                  borderRadius: "4px",
                  width: "60px",
                  height: "25px",
                  cursor: "pointer",
                  fontWeight: "bold",
                  fontSize: "12px",
                }}
                title="Remove item"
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

                {/* Counter */}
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

          {/* Move All to Cart */}
          <div
            style={{
              marginTop: "20px",
              paddingTop: "10px",
              borderTop: "2px solid #000",
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            <button
              onClick={handleMoveAllToCart}
              style={{
                backgroundColor: "#ff7300",
                color: "#fff",
                padding: "10px 20px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontWeight: "bold",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              }}
            >
              Move All to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
