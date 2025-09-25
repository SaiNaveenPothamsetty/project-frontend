import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import SendMoney from "./pages/SendMoney";
import BillPayment from "./pages/BillPayment";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import GenerateQRCode from "./pages/GenerateQRCode";
import ScanQRCode from "./pages/ScanQRCode";

import backgroundImage from "./assets/bg.png"; // <-- your background image

function App() {
  return (
    <Router>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          width: "100vw",
          margin: 0,
          padding: 0,
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Navbar */}
        <Navbar />

        {/* Page container */}
        <main
          style={{
            flex: 1,
            width: "100%",
            height: "100%",
            padding: "20px",
            boxSizing: "border-box",
            backdropFilter: "blur(4px)", // optional for readability
          }}
        >
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/send-money" element={<SendMoney />} />
            <Route path="/bill-payment" element={<BillPayment />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/generate-qr" element={<GenerateQRCode />} />
            <Route path="/scan-qr" element={<ScanQRCode />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
