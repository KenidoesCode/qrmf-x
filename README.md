# QRMF-X — Quantum-Resistant Middleware FRAMEWORK (GOD MODE)

This is the full QRMF-X God Mode demo — a production-looking, plugin-based, multi-chain quantum-resistant middleware framework designed to blow away interviewers.

Reference architecture (uploaded by candidate): `/mnt/data/Tech architecture .docx`. :contentReference[oaicite:1]{index=1}

## Quick steps (local)
1. `cd qrmf-x`
2. `npm install`
3. Start a local Hardhat node and deploy the `contracts/QRMFRevenue.sol` (see hardhat notes below).
4. Copy the contract address into `middleware/.env` as `QRMF_CONTRACT_ADDRESS`.
5. `node middleware/server.js`
6. In another terminal: `node demo/send-tx.js`
7. Visit `http://localhost:4000/qrmf-benchmark` and `http://localhost:4000/health`.

## Structure
- core/: pipeline, plugin loader, router, keystore
- plugins/: modular crypto & revenue plugins
- connectors/: chain adapters (ethereum / solana / cosmos / mock)
- middleware/: server, diagnostics, benchmark
- contracts/: QRMFRevenue.sol (permissionless revenue contract)
- cli/: helper scripts
- demo/: send-tx & benchmark tests
- docs/: architecture notes + pipeline text
- VIDEO_SCRIPT.txt: exact script to record demo

## Hardhat quickstart (local)
- Create a `hardhat` project or use global dev tools:
  - `npm init -y`
  - `npm i --save-dev hardhat @nomicfoundation/hardhat-toolbox ethers`
  - Create `hardhat.config.js` and a `scripts/deploy.js` that deploys `contracts/QRMFRevenue.sol`.
  - `npx hardhat node`
  - `npx hardhat run scripts/deploy.js --network localhost`
- Use the first Hardhat account private key in `middleware/.env`.

## Notes for the recruiter
This demo simulates PQC (ML-DSA / Kyber / SPHINCS+) for speed & reproducibility. In production we replace the HMAC/sha256 simulation with liboqs or a PQC library (Dilithium / Kyber) and run formal verification for the cryptographic code.

Deliverable prepared by: Pranav (Keni).
