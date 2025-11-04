import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/TempHeader";
import Footer from "./components/Footer";
import Register from "./components/Register";
import CusHome from "./pages/customer/CusHome";
import Login from "./components/Login";
import Home from "./components/Home";
import AdminHome from "./pages/admin/AdminHome";
import ProductManagement from "./pages/admin/ProductManagement";
import UserManagement from "./pages/admin/UserManagement";
import AddProduct from "./pages/Product/AddProduct";
import UpdateProduct from "./pages/Product/UpdateProduct";
import DeleteProduct from "./pages/Product/DeleteProduct";
import Product from "./components/Product";
import Cart from "./components/Cart";
import Wishlist from "./components/Wishlist";
import Orders from "./components/Orders";


//add user routes and import it

const containerStyle = {
  display: "flex",
  flexDirection: "column",
  minHeight: "100vh",
};

function App() {
  return (
    <div style={containerStyle}>
      <Router>
        <Header />
        <div style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/CusHome" element={<CusHome />} />
            <Route path="/login" element={<Login />} />
            <Route path="/AdminHome" element={<AdminHome />} />
            <Route path="/productManage" element={<ProductManagement />} />
            <Route path="/UserManage" element={<UserManagement />} />
            <Route path="/add-prod" element={<AddProduct />} />
            <Route path="/update-prod" element={<UpdateProduct />} />
            <Route path="/delete-prod" element={<DeleteProduct />} />
            <Route path="/prod" element={<Product />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/orders" element={<Orders />} />

          </Routes>
        </div>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
