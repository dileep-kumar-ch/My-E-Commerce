import React from "react";
import { NavLink } from "react-router-dom";

export default function ProductManagement() {
  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "10px" }}>🛍️ Product Management</h1>
      <p style={{ marginBottom: "30px" }}>
        Here you can add, delete, or update your products.
      </p>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        <NavLink
          to="/add-prod"
          style={({ isActive }) => ({
            padding: "12px 20px",
            backgroundColor: isActive ? "#0056b3" : "#007bff",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          ➕ Add Product
        </NavLink>

        <NavLink
          to="/delete-prod"
          style={({ isActive }) => ({
            padding: "12px 20px",
            backgroundColor: isActive ? "#a71d2a" : "#dc3545",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          🗑️ Delete Product
        </NavLink>

        <NavLink
          to="/update-prod"
          style={({ isActive }) => ({
            padding: "12px 20px",
            backgroundColor: isActive ? "#1e7e34" : "#28a745",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
          })}
        >
          ✏️ Update Product
        </NavLink>
      </div>
    </div>
  );
}



