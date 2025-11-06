const { ethers } = require("ethers");
const fs = require("fs");
const path = require("path");

let contract;

function init({ rpcUrl, privateKey, contractAddress }) {
  if (!rpcUrl || !privateKey || !contractAddress) {
    console.warn("Blockchain service missing config - init skipped");
    return;
  }

  try {
    const provider = new ethers.providers.JsonRpcProvider(rpcUrl);
    const wallet = new ethers.Wallet(privateKey, provider);

    // 🔧 FIX: Correct relative path (3 levels up)
    const artifactPath = path.join(__dirname, "..", "..", "..", "artifacts", "contracts", "MedoraAudit.sol", "MedoraAudit.json");
    const abi = JSON.parse(fs.readFileSync(artifactPath, "utf8")).abi;

    contract = new ethers.Contract(contractAddress, abi, wallet);
    console.log("✅ Blockchain service connected to contract:", contract.address);
  } catch (err) {
    console.error("❌ Failed to initialize blockchain service:", err.message);
  }
}

async function storeDocumentProof(ipfsHash, recordHash) {
  if (!contract) throw new Error("Contract not initialized");
  const tx = await contract.storeDocumentProof(ipfsHash, recordHash);
  return await tx.wait();
}

async function logAccess(actor, action, resourceType, resourceId, metadataCID) {
  if (!contract) throw new Error("Contract not initialized");
  const tx = await contract.logAccess(actor, action, resourceType, resourceId, metadataCID);
  return await tx.wait();
}

async function grantConsent(patientAddr, granteeAddr, permissionsCID, validFrom, validTo) {
  if (!contract) throw new Error("Contract not initialized");
  const tx = await contract.grantConsent(patientAddr, granteeAddr, permissionsCID, validFrom, validTo);
  return await tx.wait();
}

module.exports = { init, storeDocumentProof, logAccess, grantConsent };
