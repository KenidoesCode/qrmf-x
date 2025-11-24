#!/usr/bin/env node
const axios = require('axios');
const path = require('path');
const argv = process.argv.slice(2);

if (!argv[0] || argv[0] === 'help') {
  console.log('qrmf-cli: help\n  verify <payload.json>  -- POST to local middleware');
  process.exit(0);
}

if (argv[0] === 'verify') {
  const file = argv[1];
  const payload = require(path.resolve(file));
  axios.post('http://localhost:4000/qrmf-verify', payload)
    .then(r => console.log(JSON.stringify(r.data, null, 2)))
    .catch(e => console.error(e.response ? e.response.data : e.message));
}
