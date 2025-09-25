import React, { useEffect } from "react";
import { Html5Qrcode } from "html5-qrcode";

function QRCodeScanner() {
  useEffect(() => {
    const scanner = new Html5Qrcode("reader");

    scanner.start(
      { facingMode: "environment" },
      { fps: 10, qrbox: 250 },
      (decodedText) => {
        alert(`Scanned: ${decodedText}`);
        scanner.stop();
      },
      (errorMessage) => {
        console.log("Scanning...", errorMessage);
      }
    );

    return () => {
      scanner.stop().catch(err => console.error("Stop failed", err));
    };
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h3>Scan QR Code</h3>
      <div id="reader" style={{ width: "100%", height: "300px" }}></div>
    </div>
  );
}

export default QRCodeScanner;
