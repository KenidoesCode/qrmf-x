# QRMF-X Architecture (summary)

- Plugin-based signature pipeline (classical -> quantum -> verify -> fee -> forward)
- Keystore rotates PQC public keys (simulated)
- Connectors provide chain-agnostic forwarding (Ethereum/Solana/Cosmos)
- Fee-extractor calls a permissionless payable contract to accumulate revenue
- Benchmark endpoint to show latency and throughput metrics
- CLI for quick verification and analysis

Reference architecture used to design this framework: `/mnt/data/Tech architecture .docx`. :contentReference[oaicite:2]{index=2}
