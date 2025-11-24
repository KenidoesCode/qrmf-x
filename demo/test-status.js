const axios = require('axios');

const baseUrl = process.env.MW_URL_BASE || 'http://localhost:4000';

(async () => {
  try {
    const healthRes = await axios.get(`${baseUrl}/health`);
    console.log('Health endpoint response:', JSON.stringify(healthRes.data, null, 2));
  } catch (err) {
    console.error('Error calling /health:', err.response ? err.response.data : err.message);
  }

  try {
    const benchRes = await axios.get(`${baseUrl}/qrmf-benchmark`);
    console.log('Benchmark endpoint response:', JSON.stringify(benchRes.data, null, 2));
  } catch (err) {
    console.error('Error calling /qrmf-benchmark:', err.response ? err.response.data : err.message);
  }
})();
