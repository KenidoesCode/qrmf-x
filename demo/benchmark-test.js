const bench = require('../middleware/benchmark');

(async () => {
  const payload = { data: '0x' + Buffer.from('bench payload').toString('hex'), nonce: '1' };
  const r = await bench.runSample(payload, { feeWei: '0.0001 ETH' });
  console.log('Benchmark result:', r.time, 'ms');
})();
