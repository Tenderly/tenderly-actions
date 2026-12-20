import { ethers } from "hardhat";

/**
 * Placeholder deployment script for the Tenderly VNet (Husband Media).
 *
 * Run with:
 *   npx hardhat run scripts/deploy.ts --network tenderly_katana
 *
 * Replace the body with your real deployment once contracts/ is populated.
 */
async function main() {
  const [deployer] = await ethers.getSigners();

  if (!deployer) {
    throw new Error(
      "No signer available. Set PRIVATE_KEY in your .env file (see .env.example)."
    );
  }

  const network = await ethers.provider.getNetwork();
  console.log("Deploying to chain ID:", network.chainId.toString());
  console.log("Deployer             :", deployer.address);

  // Example:
  // const Factory = await ethers.getContractFactory("MyContract");
  // const contract = await Factory.deploy();
  // await contract.waitForDeployment();
  // console.log("Deployed to:", await contract.getAddress());
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
