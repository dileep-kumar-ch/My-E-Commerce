import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Cart, PersonFillGear, Heart } from "react-bootstrap-icons";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  // Check login status on load
  useEffect(() => {
    const userEmail = localStorage.getItem("userEmail");
    setIsLoggedIn(!!userEmail);
  }, []);

  // 🔥 Listen for login/logout changes across the app
  useEffect(() => {
    const handleStorageChange = () => {
      const userEmail = localStorage.getItem("userEmail");
      setIsLoggedIn(!!userEmail);
    };

    // When other components update localStorage, update here too
    window.addEventListener("storage", handleStorageChange);
    // Also listen for a custom event we’ll fire after login
    window.addEventListener("authChanged", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("authChanged", handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    setShowDropdown(false);
    navigate("/login");
    // Notify other components about logout
    window.dispatchEvent(new Event("authChanged"));
  };

  return (
    <header
      style={{ background: "#006400", color: "white", padding: "0.5rem 1rem" }}
    >
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Left section: Navigation links */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link to="/" style={linkStyle}>
            Home
          </Link>
          {!isLoggedIn && (
            <Link to="/login" style={linkStyle}>
              Login
            </Link>
          )}
          {!isLoggedIn && (
            <Link to="/register" style={linkStyle}>
              Register
            </Link>
          )}
        </div>

        {/* Right section: Cart + Wishlist + Profile Dropdown */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          {/* Cart Icon */}
          <div style={{ padding: "0.5rem" }}>
            <div
              onClick={() => {
                const userEmail = localStorage.getItem("userEmail");
                if (userEmail) {
                  navigate("/cart");
                } else {
                  navigate("/login");
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <Cart size={20} color="white" />
            </div>
          </div>

          {/* Wishlist Icon */}
          <div style={{ padding: "0.5rem" }}>
            <div
              onClick={() => {
                const userEmail = localStorage.getItem("userEmail");
                if (userEmail) {
                  navigate("/wishlist");
                } else {
                  navigate("/login");
                }
              }}
              style={{ cursor: "pointer" }}
            >
              <Heart size={20} color="white" />
            </div>
          </div>

          {/* Profile Dropdown */}
          {isLoggedIn && (
            <div className="profile-dropdown" style={{ position: "relative" }}>
              <div
                className="profile-icon"
                style={{
                  cursor: "pointer",
                  padding: "6px",
                  borderRadius: "50%",
                  transition: "background-color 0.2s",
                }}
                onMouseEnter={(e) =>
                  (e.target.style.backgroundColor = "rgba(255,255,255,0.1)")
                }
                onMouseLeave={(e) =>
                  (e.target.style.backgroundColor = "transparent")
                }
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <PersonFillGear size={20} color="white" />
              </div>

              {/* Dropdown Menu */}
              {showDropdown && (
                <div
                  className="dropdown-menu"
                  style={{
                    position: "absolute",
                    top: "100%",
                    right: "0",
                    backgroundColor: "white",
                    border: "1px solid #ddd",
                    borderRadius: "8px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                    minWidth: "160px",
                    zIndex: 1000,
                    marginTop: "6px",
                    overflow: "hidden",
                  }}
                >
                  {/* Profile Option */}
                  <div
                    style={{
                      padding: "10px 14px",
                      borderBottom: "1px solid #eee",
                      cursor: "pointer",
                      fontWeight: "600",
                      backgroundColor: "#f8f9fa",
                      transition: "background-color 0.2s",
                      color: "black",
                      fontSize: "14px",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "#e9ecef")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "#f8f9fa")
                    }
                    onClick={() => {
                      navigate("/profile");
                      setShowDropdown(false);
                    }}
                  >
                    👤 Profile
                  </div>

                  {/* Orders Option */}
                  <div
                    style={{
                      padding: "10px 14px",
                      borderBottom: "1px solid #eee",
                      cursor: "pointer",
                      transition: "background-color 0.2s",
                      color: "black",
                      fontSize: "14px",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "#f8f9fa")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "white")
                    }
                    onClick={() => {
                      navigate("/orders");
                      setShowDropdown(false);
                    }}
                  >
                    📦 My Orders
                  </div>

                  {/* Logout Option */}
                  <div
                    style={{
                      padding: "10px 14px",
                      cursor: "pointer",
                      color: "#dc3545",
                      fontWeight: "500",
                      transition: "background-color 0.2s",
                      fontSize: "14px",
                    }}
                    onMouseEnter={(e) =>
                      (e.target.style.backgroundColor = "#fff5f5")
                    }
                    onMouseLeave={(e) =>
                      (e.target.style.backgroundColor = "white")
                    }
                    onClick={handleLogout}
                  >
                    🚪 Logout
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  fontSize: "14px",
};

export default Header;
