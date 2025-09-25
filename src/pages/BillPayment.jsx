import React, { useState } from "react";

function BillPayment() {
  const [biller, setBiller] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Paying $${amount} to ${biller}`);
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "60px auto",
        padding: "40px",
        borderRadius: "18px",
        background: "rgba(255, 255, 255, 0.45)",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        color: "#111",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          fontWeight: "800",
          color: "#000",
          textAlign: "center",
          textShadow: "2px 2px 4px rgba(0,0,0,0.4)",
          marginBottom: "30px",
        }}
      >
        Bill Payment
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <input
          type="text"
          placeholder="Biller Name"
          value={biller}
          onChange={(e) => setBiller(e.target.value)}
          required
          style={{
            padding: "12px 15px",
            fontSize: "1rem",
            borderRadius: "10px",
            border: "1px solid rgba(0,0,0,0.2)",
            outline: "none",
          }}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
          style={{
            padding: "12px 15px",
            fontSize: "1rem",
            borderRadius: "10px",
            border: "1px solid rgba(0,0,0,0.2)",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            background: "linear-gradient(135deg, #28a745, #1e7e34)",
            color: "#fff",
            fontSize: "1.1rem",
            fontWeight: "600",
            padding: "12px",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "0.3s ease",
          }}
          onMouseOver={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #1e7e34, #145c25)")
          }
          onMouseOut={(e) =>
            (e.target.style.background =
              "linear-gradient(135deg, #28a745, #1e7e34)")
          }
        >
          💳 Pay Bill
        </button>
      </form>
    </div>
  );
}

export default BillPayment;
