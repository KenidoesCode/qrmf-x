const axios = require('axios');

(async () => {
  try {
    const mw = process.env.MW_URL || 'http://localhost:4000/qrmf-verify';
    const payload = {
      from: '0xDEMO_FROM',
      to: '0xDEMO_TO',
      chain: 'ethereum',
      data: '0x' + Buffer.from('QRMF-X demo payload').toString('hex'),
      nonce: Date.now().toString()
    };
    console.log('Sending payload to middleware', mw);
    const r = await axios.post(mw, payload, { timeout: 120000 });
    console.log('Middleware response:', JSON.stringify(r.data, null, 2));
  } catch (err) {
    console.error('Demo error:', err.response ? err.response.data : err.message);
  }
})();
