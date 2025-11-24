/*
Bridge validator stub.
*/
module.exports = {
  name: 'bridge-validator',
  async validate(transfer) {
    return { validated: true, proof: '0xSIMULATED_PROOF' };
  }
};
