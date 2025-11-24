module.exports = {
  name: 'mock',
  async sendTransaction(payload, ctx) {
    return { chain: 'mock', status: 'ok', forwarded: true };
  }
};
