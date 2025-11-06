require("@nomicfoundation/hardhat-ethers");
require("dotenv").config();

module.exports = {
  solidity: "0.8.20",
  networks: {
    ganache: {
      url: "http://127.0.0.1:7545", // or check your Ganache RPC address
      accounts: [
        `0x2d73950ab89a792a3ee1f2c3cd0e6604b69bbd7b3c2eb1e776499b1d29062278` // ⚠️ make sure this key exists
      ]
    }
  }
};
