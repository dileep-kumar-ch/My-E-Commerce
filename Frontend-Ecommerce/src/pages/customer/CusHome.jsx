import { useEffect, useState } from "react";
import Product from "../../components/Product";

export default function CusHome() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/getProducts") // API call
      .then(response => {
        if (!response.ok) throw new Error("Network response was not ok");
        return response.json();
      })
      .then(data => {
        console.log("Fetched products:", data);
        setProducts(data);
      })
      .catch(error => console.error("Error fetching products:", error));
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)", // 👈 4 products per row
        gap: "16px",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      {products.map(product => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  );
}
