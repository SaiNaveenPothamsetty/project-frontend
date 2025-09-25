import React, { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

function GenerateQRCode() {
  const [text, setText] = useState("");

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
        Generate QR Code
      </h1>

      <input
        type="text"
        placeholder="Enter amount or text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          marginBottom: "20px",
          padding: "12px",
          width: "100%",
          maxWidth: "500px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "1rem",
        }}
      />

      {text && (
        <div
          style={{
            marginTop: "30px",
            background: "rgba(255,255,255,0.85)",
            padding: "20px",
            borderRadius: "12px",
            display: "inline-block",
          }}
        >
          {/* ✅ Show amount only here */}
          <p
            style={{
              fontSize: "1.5rem",
              fontWeight: "700",
              marginBottom: "15px",
              color: "#000",
            }}
          >
            {text}
          </p>

          {/* ✅ QR contains only encoded data (no text visible) */}
          <QRCodeCanvas value={text} size={200} includeMargin={true} />
        </div>
      )}
    </div>
  );
}

export default GenerateQRCode;
