const EventEmitter = require('events');
const engineLoader = require('./engine-loader');
const plugins = engineLoader.loadPlugins();
const connectors = require('../connectors/mock'); // default; middleware will switch per-payload
const diagnostics = require('../middleware/diagnostics');

class Pipeline extends EventEmitter {
  constructor() {
    super();
    this.plugins = plugins;
  }

  async process(payload, ctx) {
    const result = { payload: { ...payload }, logs: [] };
    const start = Date.now();

    // Stage 1: Classical verification
    if (this.plugins['classical-ecdsa']) {
      const ok = await this.plugins['classical-ecdsa'].verify(payload);
      result.logs.push({ stage: 'classical', ok });
      if (!ok) throw new Error('classical verification failed');
    } else {
      result.logs.push({ stage: 'classical', ok: 'skipped' });
    }

    // Stage 2: Quantum signature creation
    if (this.plugins['quantum-ml-dsa']) {
      const sig = await this.plugins['quantum-ml-dsa'].sign(payload);
      result.payload.quantumSignature = sig;
      result.logs.push({ stage: 'quantum', signature: `${sig.slice(0, 16)}...` });
    } else {
      result.logs.push({ stage: 'quantum', ok: 'skipped' });
    }

    // Stage 3: Quantum verify
    if (this.plugins['quantum-ml-dsa']) {
      const okq = await this.plugins['quantum-ml-dsa'].verify(result.payload);
      result.logs.push({ stage: 'verifyQuantum', ok: okq });
      if (!okq) throw new Error('quantum verification failed');
    } else {
      result.logs.push({ stage: 'verifyQuantum', ok: 'skipped' });
    }

    // Stage 4: Fee extraction
    if (this.plugins['fee-extractor']) {
      const feeRes = await this.plugins['fee-extractor'].extract(result.payload, ctx);
      result.logs.push({ stage: 'fee', feeRes });
      // New: On-chain fee payment
      if (this.plugins['onchain-fee-payer']) {
        try {
          const onChainRes = await this.plugins['onchain-fee-payer'].handleFee(result.payload, ctx);
          result.logs.push({ stage: 'onchainFee', onChainRes });
        } catch (err) {
          result.logs.push({ stage: 'onchainFee', error: err.message });
        }
      }
    } else {
      result.logs.push({ stage: 'fee', ok: 'skipped' });
    }

    // Stage 5: Forward to chain via connector chosen by middleware
    const forwardConnector = ctx && ctx.connector ? ctx.connector : connectors;
    const forwardRes = await forwardConnector.sendTransaction(result.payload, ctx);
    result.logs.push({ stage: 'forward', forwardRes });

    result.timeMs = Date.now() - start;
    diagnostics.record(result);
    return result;
  }
}

module.exports = new Pipeline();
