const { keccak256, toUtf8Bytes } = require("ethers").utils;

function canonicalize(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(canonicalize);
  const sorted = {};
  Object.keys(obj).sort().forEach(k => sorted[k] = canonicalize(obj[k]));
  return sorted;
}

function recordHash(obj) {
  const canonical = canonicalize(obj);
  const json = JSON.stringify(canonical);
  return keccak256(toUtf8Bytes(json)); // returns 0x...
}

module.exports = { recordHash };
