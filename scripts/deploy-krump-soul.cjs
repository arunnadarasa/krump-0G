const fs = require("fs");
const path = require("path");
const hre = require("hardhat");

async function main() {
  const chainId = Number(hre.network.config.chainId || 0);
  const [deployer] = await hre.ethers.getSigners();
  const balance = await hre.ethers.provider.getBalance(deployer.address);

  console.log("Deployer:", deployer.address);
  console.log("Balance:", hre.ethers.formatEther(balance), "OG");

  const factory = await hre.ethers.getContractFactory("KrumpSoul");
  const contract = await factory.deploy();
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  const txHash = contract.deploymentTransaction()?.hash ?? "";
  console.log("Contract address:", address);
  console.log("Tx hash:", txHash);
  console.log("Explorer:", `https://chainscan-galileo.0g.ai/address/${address}`);

  const contractAddressPath = path.join(
    process.cwd(),
    "src/lib/krump/contract-address.json"
  );
  fs.writeFileSync(
    contractAddressPath,
    JSON.stringify(
      {
        address,
        chainId,
        deployedAt: new Date().toISOString(),
        txHash
      },
      null,
      2
    )
  );

  const artifactPath = path.join(
    process.cwd(),
    "hardhat/artifacts/src/contracts/KrumpSoul.sol/KrumpSoul.json"
  );
  const artifact = JSON.parse(fs.readFileSync(artifactPath, "utf8"));
  const abiPath = path.join(process.cwd(), "src/lib/krump/KrumpSoul.abi.json");
  fs.writeFileSync(abiPath, JSON.stringify(artifact.abi, null, 2));

  console.log("Wrote:", contractAddressPath);
  console.log("Wrote:", abiPath);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
