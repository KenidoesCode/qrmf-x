const pipeline = require('../core/pipeline');

module.exports = {
  async runSample(payload, ctx) {
    const start = Date.now();
    const r = await pipeline.process(payload, ctx);
    const time = Date.now() - start;
    return { r, time };
  }
};
