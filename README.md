# krump-0G

KrumpFam prototype built with TanStack Start + Hardhat, deployed on 0G Galileo testnet.

## Deploy + Verify on Galileo

### 1) Environment

Create `.env` in the project root:

```bash
OG_RPC_URL=https://evmrpc-testnet.0g.ai
OG_CHAIN_ID=16602
DEPLOYER_PRIVATE_KEY=0x...
```

Fund the deployer address via faucet:

- https://hub.0g.ai/faucet?network=testnet

### 2) Compile + Deploy

```bash
bun run hh:compile
bun run hh:deploy
```

Deployment writes:

- `src/lib/krump/contract-address.json`
- `src/lib/krump/KrumpSoul.abi.json`

### 3) Manual Contract Verification (ChainScan)

Open:

- `https://chainscan-galileo.0g.ai/address/<DEPLOYED_ADDRESS>`
- `Contract` tab -> `Verify and Publish` (or contract verification page)

Use these exact settings:

- Contract Name: `KrumpSoul`
- License: `MIT`
- Compiler: `v0.8.24+commit.e11b9ed9`
- Optimization: `Yes`
- Runs: `200`
- EVM Version: `paris` (or `default` if `paris` is unavailable)
- Constructor arguments: none

Source code:

- Upload file: `src/contracts/KrumpSoul.sol`

### 4) Known Notes

- Galileo RPC currently reports chain id `16602` in this environment.
- Hardhat verify plugin may not auto-support this chain; manual ChainScan verification is reliable.
