const { expect } = require("chai");

describe("MedoraAudit", function () {
  it("stores a document proof and emits event", async function () {
    const [owner] = await ethers.getSigners();
    const MedoraAudit = await ethers.getContractFactory("MedoraAudit");
    const medora = await MedoraAudit.deploy();
    await medora.deployed();

    const tx = await medora.storeDocumentProof("QmFakeCID", ethers.utils.keccak256(ethers.utils.toUtf8Bytes("test")));
    const receipt = await tx.wait();
    const ev = receipt.events.find(e => e.event === "DocumentStored");
    expect(ev.args.ipfsHash).to.equal("QmFakeCID");
  });
});
