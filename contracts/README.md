# Hulli contracts

`HulliDemoVault.sol` is a testnet-only demo contract, not a real yield source. See the NatSpec comment at the top of the file before touching it.

## Running the tests

`hardhat test` needs the native `@nomicfoundation/edr` binary. On a Windows machine with Application Control policies, that binary may be blocked (it is on the machine this project was built on, confirmed by loading it directly in Node rather than guessed). Rather than weaken that policy:

```shell
# From WSL (Ubuntu), where the Linux build of the binary isn't subject to the
# Windows host's policy:
nvm use 22   # or your own Node 22+
npm install
npx hardhat test
```

On Linux or macOS directly, just `npm install && npx hardhat test`.

## Compiling and deploying

Hardhat's own compile/deploy tasks also load the EDR binary, so this project uses a separate path that doesn't touch it at all:

```shell
node scripts/compile.cjs   # compiles with solc-js (pure JS/WASM)
node scripts/deploy.cjs    # deploys with viem directly
```

`scripts/deploy.cjs` reads `BASE_SEPOLIA_RPC_URL` and `DEPLOYER_PRIVATE_KEY` from `.env` (copy `.env.example`). The deployer should be a throwaway wallet funded with a small amount of Base Sepolia testnet ETH, never a personal wallet.

Current deployment: see `build/deployment.json`.
