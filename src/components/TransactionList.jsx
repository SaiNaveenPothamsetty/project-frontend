import React from "react";

function TransactionList({ transactions }) {
  const itemStyle = {
    backgroundColor: "#e9e9e9",
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px"
  };

  return (
    <div>
      <h3>Recent Transactions</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {transactions.map((tx) => (
          <li key={tx.id} style={itemStyle}>
            {tx.type} - ${tx.amount}{" "}
            {tx.to && `to ${tx.to}`} {tx.from && `from ${tx.from}`} ({tx.date})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;
