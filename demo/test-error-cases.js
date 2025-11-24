const axios = require('axios');

const mw = process.env.MW_URL || 'http://localhost:4000/qrmf-verify';

const errorPayloads = [
  {
    name: 'Empty Payload',
    payload: {}
  },
  {
    name: 'Missing Chain',
    payload: {
      from: '0xErrorFrom',
      to: '0xErrorTo',
      data: '0x1234',
      nonce: Date.now().toString()
    }
  },
  {
    name: 'Invalid Data Format',
    payload: {
      from: '0xErrorFrom',
      to: '0xErrorTo',
      chain: 'ethereum',
      data: 1234,  // should be hex string
      nonce: Date.now().toString()
    }
  },
  {
    name: 'Invalid Nonce Type',
    payload: {
      from: '0xErrorFrom',
      to: '0xErrorTo',
      chain: 'ethereum',
      data: '0x1234',
      nonce: 1234567  // should be string
    }
  }
];

(async () => {
  for (const test of errorPayloads) {
    console.log(`Running error test: ${test.name}`);
    try {
      const res = await axios.post(mw, test.payload, { timeout: 10000 });
      console.log(`Response for ${test.name}:`, JSON.stringify(res.data, null, 2));
    } catch (err) {
      console.error(`Error response for ${test.name}:`, err.response ? err.response.data : err.message);
    }
    console.log('-----------------------------------');
  }
})();
