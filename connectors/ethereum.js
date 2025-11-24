const { ethers } = require('ethers');

module.exports = {
  name: 'ethereum',
  async sendTransaction(payload, ctx) {
    // Demo: if ctx.provider and ctx.wallet exist, send raw tx or call provider.
    // For simplest, return simulated response.
    if (ctx && ctx.provider && ctx.wallet && payload && payload.data) {
      // In a real integration: create tx, sign and send
      return { chain: 'ethereum', status: 'simulated-sent', note: 'use provider/wallet for real' };
    }
    return { chain: 'ethereum', status: 'simulated' };
  }
};
