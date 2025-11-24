const ethers = require('ethers');
const QRMFRevenueABI = [
  "function payForQuantumVerification(address beneficiary, string calldata note) external payable",
];

// Example On-chain Fee Payer Plugin for QRMF Middleware
class OnchainFeePayer {
  constructor() {
    this.contractAddress = process.env.QRMF_REVENUE_CONTRACT_ADDRESS || null;
    const privateKey = process.env.QRMF_WALLET_PRIVATE_KEY || null;
    const rpcUrl = process.env.QRMF_CHAIN_RPC_URL || 'http://localhost:8545';

    if (!this.contractAddress || !privateKey) {
      console.warn('[onchain-fee-payer] Contract address or wallet private key not set - on-chain fee payment is disabled');
      this.enabled = false;
      return;
    }

    this.provider = new ethers.providers.JsonRpcProvider(rpcUrl);
    this.wallet = new ethers.Wallet(privateKey, this.provider);
    this.contract = new ethers.Contract(this.contractAddress, QRMFRevenueABI, this.wallet);
    this.enabled = true;
  }

  async payFee(amountWei, beneficiary, note = 'QRMF quantum fee') {
    if (!this.enabled) {
      console.log('[onchain-fee-payer] Plugin disabled, skipping fee payment');
      return { status: 'skipped' };
    }
    try {
      const tx = await this.contract.payForQuantumVerification(beneficiary, note, { value: amountWei });
      console.log(`[onchain-fee-payer] Sent fee payment tx: ${tx.hash}`);
      await tx.wait();
      console.log(`[onchain-fee-payer] Transaction confirmed: ${tx.hash}`);
      return { status: 'success', txHash: tx.hash };
    } catch (err) {
      console.error('[onchain-fee-payer] Fee payment failed', err);
      throw err;
    }
  }

  // Middleware plugin interface
  async handleFee(paymentPayload, ctx) {
    const feeAmountWei = ethers.utils.parseEther('0.0001'); // Example fixed fee amount, replace with real calculation as needed
    const beneficiary = ctx.qrmfAddress || this.wallet.address;

    // Call on-chain fee payment
    const res = await this.payFee(feeAmountWei, beneficiary);
    return res;
  }
}

module.exports = new OnchainFeePayer();
