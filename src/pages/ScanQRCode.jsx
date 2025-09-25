import React, { useEffect } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";

function ScanQRCode() {
  useEffect(() => {
    const scanner = new Html5QrcodeScanner("reader", {
      qrbox: 250,
      fps: 5,
    });

    scanner.render(
      (decodedText) => {
        alert(`QR Code detected: ${decodedText}`);
      },
      (error) => {
        console.warn(error);
      }
    );
  }, []);

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "60px auto",
        padding: "40px",
        borderRadius: "18px",
        background: "rgba(255, 255, 255, 0.45)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        color: "#111",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "800",
          color: "#000",
          textShadow: "2px 2px 4px rgba(0,0,0,0.4)",
          marginBottom: "30px",
        }}
      >
        Scan QR Code
      </h1>

      <div
        id="reader"
        style={{
          marginTop: "20px",
          width: "100%",
          minHeight: "300px",
          borderRadius: "12px",
          background: "rgba(255,255,255,0.85)",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          padding: "10px",
        }}
      ></div>
    </div>
  );
}

export default ScanQRCode;
