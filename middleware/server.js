require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const engineLoader = require('../core/engine-loader');
const pipeline = require('../core/pipeline');
const router = require('../core/router');
const diagnostics = require('./diagnostics');
const benchmark = require('./benchmark');
const config = require('./config');
const onchainFeePayer = require('./plugins/onchain-fee-payer');

const app = express();

app.use(bodyParser.json({ limit: '5mb' }));

// Serve frontend build static files
const path = require('path');
app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));

const plugins = engineLoader.loadPlugins();
plugins['onchain-fee-payer'] = onchainFeePayer; // Register new plugin

app.post('/qrmf-verify', async (req, res) => {
  try {
    const payload = req.body;
    const ctx = {};
    ctx.connector = router.selectConnector(payload);
    ctx.qrmfAddress = config.QRMF_REVENUE_ADDRESS;

    const result = await pipeline.process(payload, ctx);
    res.json({ success: true, result });
  } catch (err) {
    console.error('[QRMF-X][Error]', err);
    res.json({ success: false, error: err.message });
  }
});

app.get('/health', (req, res) => {
  const health = diagnostics.getHealth();
  res.json(health);
});

app.get('/qrmf-benchmark', (req, res) => {
  const stats = benchmark.getStats();
  res.json(stats);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`[QRMF-X] Middleware listening on port ${PORT}`);
});
