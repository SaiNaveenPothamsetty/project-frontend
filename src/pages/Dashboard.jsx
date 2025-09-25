import React from "react";

function Dashboard() {
  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "50px auto",
        padding: "40px",
        borderRadius: "18px",
        background: "rgba(255, 255, 255, 0.45)", // more visible
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        color: "#111",
        fontWeight: 600, // bolder text overall
      }}
    >
      <h1
        style={{
          fontSize: "3rem", // bigger
          fontWeight: "800", // extra bold
          color: "#000",
          textShadow: "2px 2px 4px rgba(0,0,0,0.4)", // stronger highlight
          marginBottom: "30px",
        }}
      >
        Welcome Back!
      </h1>

      <h3
        style={{
          fontWeight: "700",
          fontSize: "1.6rem", // larger
          marginBottom: "10px",
        }}
      >
        Balance
      </h3>
      <p
        style={{
          fontSize: "1.5rem", // bigger balance number
          fontWeight: "700",
          marginBottom: "30px",
        }}
      >
        $5,200
      </p>

      <h3
        style={{
          fontWeight: "700",
          fontSize: "1.6rem",
          marginBottom: "15px",
        }}
      >
        Recent Transactions
      </h3>
      <ul
        style={{
          fontSize: "1.3rem", // larger list items
          lineHeight: "2rem",
        }}
      >
        <li>
          <strong>Sent</strong> - $500 to Alice <em>(2025-09-23)</em>
        </li>
        <li>
          <strong>Received</strong> - $1200 from Bob <em>(2025-09-21)</em>
        </li>
        <li>
          <strong>Bill Payment</strong> - $300 <em>(2025-09-20)</em>
        </li>
      </ul>
    </div>
  );
}

export default Dashboard;
