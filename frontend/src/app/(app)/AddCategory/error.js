"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Caught error:", error);
  }, [error]);

  return (
    <div style={{ padding: 20 }}>
      <h2>Something went wrong in Dashboard!</h2>
      <p>{error.message}</p>
      <button
        onClick={() => reset()} // re-attempt rendering
        style={{
          padding: "8px 12px",
          border: "1px solid #333",
          borderRadius: "4px",
          marginTop: "10px",
        }}
      >
        Try Again
      </button>
    </div>
  );
}
