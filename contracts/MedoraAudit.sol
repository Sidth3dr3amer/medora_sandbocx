// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.19;

/// @title Medora Audit & Document Registry
/// @notice Minimal contract to store document proofs and access logs
contract MedoraAudit {
    address public owner;
    uint256 public documentCount;
    uint256 public accessLogCount;
    uint256 public consentCount;

    constructor() {
        owner = msg.sender;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    // Document proof
    struct DocumentProof {
        uint256 id;
        string ipfsHash;
        bytes32 recordHash;
        uint256 uploadedAt;
        address uploader;
    }
    mapping(uint256 => DocumentProof) public documents;
    event DocumentStored(uint256 indexed id, string ipfsHash, bytes32 recordHash, address uploader);

    function storeDocumentProof(string calldata ipfsHash, bytes32 recordHash) external onlyOwner returns (uint256) {
        documentCount++;
        documents[documentCount] = DocumentProof(documentCount, ipfsHash, recordHash, block.timestamp, msg.sender);
        emit DocumentStored(documentCount, ipfsHash, recordHash, msg.sender);
        return documentCount;
    }

    // Access log
    struct AccessLog {
        uint256 id;
        address actor;
        string action;
        string resourceType;
        uint256 resourceId;
        uint256 timestamp;
        string metadataCID;
    }
    mapping(uint256 => AccessLog) public accessLogs;
    event AccessLogged(uint256 indexed id, address actor, string action, string resourceType, uint256 resourceId);

    function logAccess(
        address actor,
        string calldata action,
        string calldata resourceType,
        uint256 resourceId,
        string calldata metadataCID
    ) external onlyOwner returns (uint256) {
        accessLogCount++;
        accessLogs[accessLogCount] = AccessLog(accessLogCount, actor, action, resourceType, resourceId, block.timestamp, metadataCID);
        emit AccessLogged(accessLogCount, actor, action, resourceType, resourceId);
        return accessLogCount;
    }

    // Consent
    struct Consent {
        uint256 id;
        address patient;
        address grantee;
        string permissionsCID;
        uint256 validFrom;
        uint256 validTo;
        bool revoked;
    }
    mapping(uint256 => Consent) public consents;
    event ConsentGranted(uint256 indexed id, address patient, address grantee);

    function grantConsent(
        address patient,
        address grantee,
        string calldata permissionsCID,
        uint256 validFrom,
        uint256 validTo
    ) external onlyOwner returns (uint256) {
        consentCount++;
        consents[consentCount] = Consent(consentCount, patient, grantee, permissionsCID, validFrom, validTo, false);
        emit ConsentGranted(consentCount, patient, grantee);
        return consentCount;
    }

    function revokeConsent(uint256 consentId) external onlyOwner {
        require(consents[consentId].patient != address(0), "Invalid consent");
        consents[consentId].revoked = true;
    }
}
