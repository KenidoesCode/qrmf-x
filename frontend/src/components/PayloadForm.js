import React, { useState } from "react";
import { postVerify } from "../api";

export default function PayloadForm() {
  const [payload, setPayload] = useState({
    from: "",
    to: "",
    data: "",
    chain: "",
    nonce: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await postVerify(payload);
      setResult(res);
    } catch (err) {
      console.error("Verification Error:", err);
      setResult({ success: false, error: err.message });
    }

    setLoading(false);
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>QRMF-X Transaction Verification</h2>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        
        <input
          placeholder="From (0x...)"
          value={payload.from}
          onChange={(e) => setPayload({ ...payload, from: e.target.value })}
        />

        <input
          placeholder="To (0x...)"
          value={payload.to}
          onChange={(e) => setPayload({ ...payload, to: e.target.value })}
        />

        <input
          placeholder="Data (0x...)"
          value={payload.data}
          onChange={(e) => setPayload({ ...payload, data: e.target.value })}
        />

        <input
          placeholder="Chain (ethereum / solana / cosmos)"
          value={payload.chain}
          onChange={(e) => setPayload({ ...payload, chain: e.target.value })}
        />

        <input
          placeholder="Nonce (optional)"
          value={payload.nonce}
          onChange={(e) => setPayload({ ...payload, nonce: e.target.value })}
        />

        <button type="submit" disabled={loading} style={{ padding: "10px" }}>
          {loading ? "Verifying..." : "Verify Transaction"}
        </button>
      </form>

      {result && (
        <pre style={{ background: "#111", color: "#fff", padding: "15px", marginTop: "20px", borderRadius: "10px" }}>
{JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
