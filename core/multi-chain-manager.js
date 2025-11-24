const connectors = {
  ethereum: require('../connectors/ethereum'),
  solana: require('../connectors/solana'),
  cosmos: require('../connectors/cosmos'),
  mock: require('../connectors/mock')
};

function get(chainName) {
  return connectors[chainName] || connectors.mock;
}

module.exports = { get };
