/*
Simulated classical ECDSA checker for demo purposes.
Real implementation would use ecrecover or signature verification.
*/
module.exports = {
  name: 'classical-ecdsa',
  async verify(payload) {
    // quick sanity check for demo
    if (!payload || !payload.data) return false;
    return true;
  }
};
