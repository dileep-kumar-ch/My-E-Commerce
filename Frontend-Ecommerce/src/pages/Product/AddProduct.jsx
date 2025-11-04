import React, { useState } from "react";

export default function ProductForm() {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    photo: "",
    category: "cloth", // default option
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct({ ...product, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted product:", product);
    alert("Product submitted! Check console for data.");
    // You can call your API here to save the product
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          width: "400px",
          padding: "30px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          borderRadius: "10px",
          textAlign: "center",
          backgroundColor: "white",
        }}
      >
        <h1 style={{ marginBottom: "20px" }}>🛒 Add Product</h1>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={product.name}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={product.description}
            onChange={handleChange}
            style={{ ...inputStyle, height: "80px" }}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={product.price}
            onChange={handleChange}
            style={inputStyle}
            required
          />

          <input
            type="text"
            name="photo"
            placeholder="Photo Filename (e.g., samsung_tv.png)"
            value={product.photo}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="electronics">Electronics</option>
            <option value="cloth">Cloth</option>
          </select>

          <button type="submit" style={submitButtonStyle}>
            💾 Submit Product
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px 15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  outline: "none",
  width: "90%",
  // boxSizing: "border-box",
};

const submitButtonStyle = {
  padding: "12px",
  backgroundColor: "#28a745",
  color: "white",
  borderRadius: "8px",
  fontWeight: "bold",
  border: "none",
  cursor: "pointer",
};
