/*
Simple analyzer that scans a payload and warns about classical-only signatures
*/
const path = require('path');
const payload = require(path.resolve(process.argv[2] || './payload.json'));
if (!payload) { console.error('provide json payload'); process.exit(1); }
if (!payload.data) console.warn('payload has no data field');
if (!payload.quantumSignature) console.warn('no quantumSignature present — recommend adding ML-DSA plugin');
console.log('Analysis complete (simulated).');
