const axios = require('axios');

const mw = process.env.MW_URL || 'http://localhost:4000/qrmf-verify';

const payloads = [
  {
    name: 'Ethereum Payload',
    payload: {
      from: '0xDEMO_FROM',
      to: '0xDEMO_TO',
      chain: 'ethereum',
      data: '0x' + Buffer.from('QRMF-X demo payload').toString('hex'),
      nonce: Date.now().toString()
    }
  },
  {
    name: 'Solana Payload',
    payload: {
      from: 'DemoFromSolana',
      to: 'DemoToSolana',
      chain: 'solana',
      data: '0x' + Buffer.from('QRMF-X solana payload').toString('hex'),
      nonce: Date.now().toString()
    }
  },
  {
    name: 'Cosmos Payload',
    payload: {
      from: 'DemoFromCosmos',
      to: 'DemoToCosmos',
      chain: 'cosmos',
      data: '0x' + Buffer.from('QRMF-X cosmos payload').toString('hex'),
      nonce: Date.now().toString()
    }
  },
  {
    name: 'Invalid Payload',
    payload: {
      from: 'InvalidFrom',
      to: 'InvalidTo',
      chain: 'unknown',
      data: '0x1234',
      nonce: Date.now().toString()
    }
  }
];

(async () => {
  for (const test of payloads) {
    console.log(`Running test: ${test.name}`);
    try {
      const res = await axios.post(mw, test.payload, { timeout: 120000 });
      console.log(`Response for ${test.name}:`, JSON.stringify(res.data, null, 2));
    } catch (err) {
      console.error(`Error for ${test.name}:`, err.response ? err.response.data : err.message);
    }
    console.log('-----------------------------------');
  }
})();
