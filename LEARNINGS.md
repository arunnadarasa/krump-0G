# KrumpFam Deployment Learnings

## Successes
- Hardhat-based deployment to 0G Galileo succeeded.
- Contract `KrumpSoul` is deployed at `0x7f11c68e77BE4Fd328c0EB8a21e5d7f42EdaAd6e`.
- ABI and deployed contract metadata were written to:
  - `src/lib/krump/KrumpSoul.abi.json`
  - `src/lib/krump/contract-address.json`
- Manual verification on 0G ChainScan succeeded with:
  - Solidity `0.8.24`
  - Optimizer enabled, `200` runs
  - EVM version `paris`
  - License `MIT`

## Failures And Friction
- Initial deploy failed because configured chain id (`16601`) did not match RPC-reported chain id (`16602`).
- Hardhat verify plugin could not auto-verify on Galileo because the chain is not recognized as a built-in Etherscan-compatible target in plugin defaults.
- Hardhat warns on Node `v25.x` (unsupported by Hardhat v2), even though compile and deploy still completed.

## Learnings
- Prefer chain id from environment (`OG_CHAIN_ID`) rather than hardcoding.
- Keep deploy script chain-aware when writing `contract-address.json`.
- For Galileo, manual ChainScan verification is currently the most reliable path.
- Bytecode comparison against local artifacts is a strong fallback verification method when plugin verification is unavailable.

## Recommended Next Steps
- Pin Node to an LTS version supported by Hardhat v2 (for example Node 20).
- Add a small `verify:manual` checklist to repo docs for repeatable verification.
- Add wallet + on-chain frontend actions now that ABI and deployed address are in place.
