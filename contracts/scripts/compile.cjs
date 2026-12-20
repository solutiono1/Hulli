const fs = require("fs");
const path = require("path");
const solc = require("solc");

const contractPath = path.join(__dirname, "..", "contracts", "HulliDemoVault.sol");
const source = fs.readFileSync(contractPath, "utf8");

const input = {
  language: "Solidity",
  sources: {
    "HulliDemoVault.sol": { content: source },
  },
  settings: {
    outputSelection: {
      "*": { "*": ["abi", "evm.bytecode.object"] },
    },
    optimizer: { enabled: true, runs: 200 },
  },
};

const output = JSON.parse(solc.compile(JSON.stringify(input)));

if (output.errors) {
  const fatal = output.errors.filter((e) => e.severity === "error");
  for (const e of output.errors) console.error(e.formattedMessage);
  if (fatal.length > 0) process.exit(1);
}

const contract = output.contracts["HulliDemoVault.sol"]["HulliDemoVault"];
const artifact = {
  abi: contract.abi,
  bytecode: "0x" + contract.evm.bytecode.object,
};

const outDir = path.join(__dirname, "..", "build");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "HulliDemoVault.json"),
  JSON.stringify(artifact, null, 2),
);

console.log("Compiled OK. ABI entries:", artifact.abi.length);
console.log("Bytecode length:", artifact.bytecode.length);
