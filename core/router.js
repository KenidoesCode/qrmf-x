const eth = require('../connectors/ethereum');
const sol = require('../connectors/solana');
const cosmos = require('../connectors/cosmos');
const mock = require('../connectors/mock');

function selectConnector(payload) {
  if (!payload) return mock;
  if (payload.chain === 'solana' || payload.chainId === 'solana') return sol;
  if (payload.chain === 'cosmos' || payload.chainId === 'cosmos') return cosmos;
  // default ethereum if chain undefined or 'ethereum' or chainId 1
  return eth;
}

module.exports = { selectConnector };
