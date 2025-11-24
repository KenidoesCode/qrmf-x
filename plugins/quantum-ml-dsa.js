/*
Simulated ML-DSA plugin.
In production swap for real liboqs / Dilithium implementation.
*/
const crypto = require('crypto');

module.exports = {
  name: 'quantum-ml-dsa',
  async sign(payload) {
    // deterministic HMAC-SHA256 over data + nonce for demo
    const msg = (payload.data || '') + (payload.nonce || '');
    const h = crypto.createHmac('sha256', 'QRMF-GODMODE-SECRET').update(msg).digest('hex');
    return '0x' + h;
  },
  async verify(payload) {
    if (!payload.quantumSignature) return false;
    const expected = await this.sign(payload);
    return expected === payload.quantumSignature;
  }
};
