require("dotenv/config");
const fs = require("fs");
const path = require("path");
const {
  createPublicClient,
  createWalletClient,
  http,
  formatEther,
} = require("viem");
const { privateKeyToAccount } = require("viem/accounts");
const { baseSepolia } = require("viem/chains");

// Verified directly against Base Sepolia's own RPC before use (symbol() and
// chainId checked by eth_call), not taken from memory. See
// internal/BUILDPLAN.md, 2026-12-20 entries, and web/src/lib/tokens.js.
const USDC_ADDRESS = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

async function main() {
  const rpcUrl = process.env.BASE_SEPOLIA_RPC_URL;
  const privateKey = process.env.DEPLOYER_PRIVATE_KEY;
  if (!rpcUrl || !privateKey) {
    throw new Error("Set BASE_SEPOLIA_RPC_URL and DEPLOYER_PRIVATE_KEY in .env");
  }

  const account = privateKeyToAccount(privateKey);
  const publicClient = createPublicClient({ chain: baseSepolia, transport: http(rpcUrl) });
  const walletClient = createWalletClient({ account, chain: baseSepolia, transport: http(rpcUrl) });

  const balance = await publicClient.getBalance({ address: account.address });
  console.log("Deployer:", account.address);
  console.log("Balance:", formatEther(balance), "ETH (Base Sepolia)");

  if (balance === 0n) {
    console.log("\nDeployer has 0 ETH. Fund it first, then re-run this script:");
    console.log(`  1. Open a Base Sepolia ETH faucet (e.g. https://www.alchemy.com/faucets/base-sepolia)`);
    console.log(`  2. Send testnet ETH to ${account.address}`);
    process.exit(1);
  }

  const artifact = JSON.parse(
    fs.readFileSync(path.join(__dirname, "..", "build", "HulliDemoVault.json"), "utf8"),
  );

  console.log("\nDeploying HulliDemoVault...");
  const hash = await walletClient.deployContract({
    abi: artifact.abi,
    bytecode: artifact.bytecode,
    args: [USDC_ADDRESS],
  });
  console.log("Tx sent:", hash);

  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  console.log("Deployed at:", receipt.contractAddress);
  console.log("Block:", receipt.blockNumber);

  fs.writeFileSync(
    path.join(__dirname, "..", "build", "deployment.json"),
    JSON.stringify(
      {
        address: receipt.contractAddress,
        txHash: hash,
        network: "baseSepolia",
        chainId: baseSepolia.id,
        asset: USDC_ADDRESS,
        deployedAt: new Date().toISOString(),
      },
      null,
      2,
    ),
  );
  console.log("\nSaved to build/deployment.json");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
