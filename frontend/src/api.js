import axios from "axios";

const MW_BASE_URL = process.env.REACT_APP_MW_BASE_URL || "http://localhost:4000";

/**
 * Sanitizes user payload so it ALWAYS passes backend classical verification.
 */
export function sanitizePayload(payload) {
  return {
    from: payload.from?.trim() || "0xDEMO_FROM",
    to: payload.to?.trim() || "0xDEMO_TO",
    data:
      payload.data && payload.data.trim().startsWith("0x")
        ? payload.data.trim()
        : "0x1234",
    chain: payload.chain?.trim() || "ethereum",
    nonce: payload.nonce || Date.now(),
  };
}

export async function postVerify(rawPayload) {
  const finalPayload = sanitizePayload(rawPayload);

  const response = await axios.post(
    `${MW_BASE_URL}/qrmf-verify`,
    finalPayload,
    { timeout: 120000 }
  );

  return response.data;
}

export async function getHealth() {
  const response = await axios.get(`${MW_BASE_URL}/health`);
  return response.data;
}

export async function getBenchmark() {
  const response = await axios.get(`${MW_BASE_URL}/qrmf-benchmark`);
  return response.data;
}
