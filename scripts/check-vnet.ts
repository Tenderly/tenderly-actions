import { ethers } from "hardhat";

/**
 * Verifies connectivity to the Tenderly Virtual Environment (VNet: Husband Media)
 * and prints basic chain info. Run with:
 *
 *   npx hardhat run scripts/check-vnet.ts --network tenderly_katana
 */
async function main() {
  const network = await ethers.provider.getNetwork();
  const blockNumber = await ethers.provider.getBlockNumber();
  const signers = await ethers.getSigners();

  console.log("Network        : tenderly_katana (Tenderly VNet: Husband Media)");
  console.log("Chain ID       :", network.chainId.toString());
  console.log("Block number   :", blockNumber);

  if (signers.length === 0) {
    console.log("Signer         : none (set PRIVATE_KEY in .env to enable sending txs)");
    return;
  }

  const [signer] = signers;
  const balance = await ethers.provider.getBalance(signer.address);
  console.log("Signer address :", signer.address);
  console.log("Signer balance :", ethers.formatEther(balance), "ETH");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
