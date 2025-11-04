import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    role: "",      
    gender: "",    
    dob: "",       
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

    const { username, phone, email, password, role, gender, dob } = formData;

    if (!username || !phone || !email || !password || !role || !gender || !dob) {
      alert("Please fill out all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/signUp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const result = await response.text();
        alert("Registration successful: " + result);
        setFormData({
          username: "",
          phone: "",
          email: "",
          password: "",
          role: "",
          gender: "",
          dob: "",
        });
        navigate("/Login");
      } else {
        const errorText = await response.text();
        alert("Registration failed: " + errorText);
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to the server");
    }
  };

  return (
    <div style={outerWrapper}>
      <div style={containerStyle}>
        <h2 style={titleStyle}>Register here</h2>
        <form onSubmit={handleSubmit} style={formStyle}>
          {/* Name */}
          <div style={fieldStyle}>
            <label>Name:</label>
            <input
              type="text"
              name="username"
              placeholder="Enter your name"
              value={formData.username}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Phone */}
          <div style={fieldStyle}>
            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Email */}
          <div style={fieldStyle}>
            <label>Email:</label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Password */}
          <div style={fieldStyle}>
            <label>Password:</label>
            <input
              type="password"
              name="password"
              placeholder="Enter strong password"
              value={formData.password}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Role */}
          <div style={fieldStyle}>
            <label>Role:</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="">Select role</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Gender */}
          <div style={fieldStyle}>
            <label>Gender:</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              style={inputStyle}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Date of Birth */}
          <div style={fieldStyle}>
            <label>Date of Birth:</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>

          {/* Submit Button */}
          <button type="submit" style={buttonStyle}>
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

// ✅ Styles (unchanged)
const outerWrapper = {
  backgroundColor: "#f4f7fa",
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  // padding: "1rem",                // optional spacing on small screens
  justifyContent: "center",
};

const containerStyle = {
  maxWidth: "500px",
  maxHeight: "600px",   // <-- limit max height
  overflowY: "auto",   // <-- scroll if content exceeds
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
