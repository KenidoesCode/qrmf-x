module.exports = {
  name: 'solana',
  async sendTransaction(payload, ctx) {
    // Simulated - real would use @solana/web3.js
    return { chain: 'solana', status: 'simulated' };
  }
};
