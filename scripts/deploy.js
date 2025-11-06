const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", await deployer.getAddress());

  const MedoraAudit = await ethers.getContractFactory("MedoraAudit");
  const medora = await MedoraAudit.deploy();

  // Wait for deployment to finish
  await medora.waitForDeployment();

  // Get deployed address (v6 uses getAddress or .target)
  console.log("MedoraAudit deployed to:", await medora.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
