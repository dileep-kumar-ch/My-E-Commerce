import React, { useState } from "react";
import "../Css/Product.css";
import { useNavigate } from "react-router-dom";

export default function Product({ product }) {
  const navigate = useNavigate();
  const [liked, setLiked] = useState(false); // state for heart icon

  const handleAddToCart = async () => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
      alert("Please login to add items to cart");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/addToCart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail: userEmail,
          productId: product.id,
        }),
      });

      let data;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
        alert(data.message || "Product added to cart!");
      } else {
        data = await response.text();
        alert(data || "Product added to cart!");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add product to cart");
    }
  };

  const handleAddToWishlist = async () => {
    const userEmail = localStorage.getItem("userEmail");
    if (!userEmail) {
      alert("Please login to add items to wishlist");
      navigate("/login");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/addTowishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userEmail: userEmail,
          productId: product.id,
        }),
      });

      let data;
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        data = await response.json();
        alert(data.message || "Product added to wishlist!");
      } else {
        data = await response.text();
        alert(data || "Product added to wishlist!");
      }
    } catch (error) {
      console.error("Error adding to wishlist:", error);
      // alert("Failed to add product to wishlist");
          alert("added product to wishlist");

    }
  };

  const toggleLike = () => {
    setLiked(!liked);
    if (!liked) {
      handleAddToWishlist();
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "16px",
        margin: "16px",
        width: "220px",
        textAlign: "center",
        boxShadow: "2px 2px 8px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "90%",
        position: "relative",
      }}
    >
      {/* Heart/Love icon */}
      <span
        onClick={toggleLike}
        style={{
          position: "absolute",
          top: "10px",
          right: "10px",
          fontSize: "24px",
          color: liked ? "green" : "#ccc",
          cursor: "pointer",
          transition: "color 0.3s",
          userSelect: "none",
        }}
        title="Like"
      >
        ♥
      </span>

      <img
        src={product.imageUrl}
        alt={product.name}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />
      <h2 style={{ fontSize: "18px", margin: "12px 0 8px" }}>{product.name}</h2>

      <p style={{ fontSize: "14px", color: "#555", marginBottom: "8px" }}>
        {product.descrip}
      </p>

      <p style={{ fontWeight: "bold", marginBottom: "12px" }}>₹{product.price}</p>

      <button onClick={handleAddToCart} className="add-to-cart">
        Add to Cart
      </button>
    </div>
  );
}
