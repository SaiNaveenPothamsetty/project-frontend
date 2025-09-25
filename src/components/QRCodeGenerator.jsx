import React, { useState } from "react";
import { QRCodeSVG } from "qrcode.react"; // ✅ named export

function QRCodeGenerator() {
  const [value, setValue] = useState("");

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h3>Generate QR Code</h3>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter text or amount"
        style={{ padding: "8px", width: "80%", marginBottom: "20px" }}
      />
      <div style={{ marginTop: "20px" }}>
        {value && <QRCodeSVG value={value} size={200} />}
      </div>
    </div>
  );
}

export default QRCodeGenerator;
