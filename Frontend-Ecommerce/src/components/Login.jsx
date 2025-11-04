import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;
    if (!email || !password) {
      alert("Please fill out all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/signIn", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorText = await response.text();
        alert("Login failed: " + errorText);
      } else {
        const result = await response.json(); // backend returns { role, message }

        // Store role only
        localStorage.setItem("userRole", result.role);
        localStorage.setItem("userEmail", formData.email); // ✅ store email

        // Role-based redirect
        if (result.role === "admin") {
          navigate("/AdminHome");
        } else if (result.role === "user") {
          navigate("/CusHome");
        } else {
          alert("Unknown role: " + result.role);
        }

        setFormData({ email: "", password: "" });
        console.log("Server response:", result);
        alert(result.message);
      }
      } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to the server");
    }
  };

  return (
    <div style={outerWrapper}>
      <div style={containerStyle}>
        <h2 style={titleStyle}>Login here</h2>
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={fieldStyle}>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <div style={fieldStyle}>
            <label>Password:</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          <button type="submit" style={buttonStyle}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

// Styles (unchanged)
const outerWrapper = {
  backgroundColor: "#f4f7fa",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const containerStyle = {
  maxWidth: "500px",
  width: "100%",
  padding: "2.5rem",
  borderRadius: "10px",
  backgroundColor: "#fff",
  boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
};

const titleStyle = {
  marginBottom: "2rem",
  fontWeight: "600",
  color: "#1e1e1e",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
};

const fieldStyle = {
  marginBottom: "1.5rem",
};

const inputStyle = {
  width: "95%",
  padding: "0.75rem",
  borderRadius: "6px",
  border: "1px solid #ccc",
  fontSize: "1rem",
};

const buttonStyle = {
  padding: "0.75rem",
  backgroundColor: "#28a745",
  color: "#fff",
  fontSize: "1rem",
  fontWeight: "bold",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  transition: "background-color 0.3s ease",
};
