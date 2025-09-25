import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#007bff",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Logo / Title */}
      <h1 style={{ color: "white", margin: 0 }}>
        <span style={{ fontWeight: "bold" }}>Digital Wallet</span>
      </h1>

      {/* Navigation Links */}
      <div>
        <Link to="/dashboard" style={linkStyle}>
          Dashboard
        </Link>
        <Link to="/send-money" style={linkStyle}>
          Send Money
        </Link>
        <Link to="/bill-payment" style={linkStyle}>
          Bill Payment
        </Link>
        <Link to="/generate-qr" style={linkStyle}>
          Generate QR
        </Link>
        <Link to="/scan-qr" style={linkStyle}>
          Scan QR
        </Link>
        <Link to="/login" style={linkStyle}>
          Login
        </Link>
        <Link to="/signup" style={linkStyle}>
          Signup
        </Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  marginLeft: "20px",
  textDecoration: "none",
  fontWeight: "bold",
  transition: "color 0.3s ease",
};

export default Navbar;
