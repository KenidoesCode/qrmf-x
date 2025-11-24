/*
Fee extractor: calls a payable contract in a permissionless manner.
For the demo we simulate on-chain fee payment if real provider isn't supplied.
If ctx contains provider/wallet/qrmfContract, call contract.
*/
const { ethers } = require('ethers');

module.exports = {
  name: 'fee-extractor',
  async extract(payload, ctx) {
    if (ctx && ctx.provider && ctx.wallet && ctx.qrmfAddress) {
      try {
        const qrmfAbi = ["function payForQuantumVerification(address beneficiary, string calldata note) external payable"];
        const contract = new ethers.Contract(ctx.qrmfAddress, qrmfAbi, ctx.wallet);
        const feeWei = ctx.feeWei || ethers.parseEther("0.0001");
        const tx = await contract.payForQuantumVerification(payload.to || ctx.wallet.address, "QRMF demo fee", { value: feeWei });
        const receipt = await tx.wait();
        return { onChain: true, txHash: receipt.transactionHash || receipt.hash || tx.hash };
      } catch (e) {
        return { onChain: false, error: e.message };
      }
    }
    // simulation fallback
    return { onChain: false, paid: ctx && ctx.feeWei ? ctx.feeWei : "0.0001 ETH (simulated)" };
  }
};
