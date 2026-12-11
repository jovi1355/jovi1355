require("@nomicfoundation/hardhat-toolbox");
const { subtask } = require("hardhat/config");
const path = require("path");

subtask("compile:solidity:solc:get-build").setAction(async ({ solcVersion }) => {
  return {
    version: solcVersion,
    longVersion: solcVersion,
    compilerPath: path.join(__dirname, "node_modules/solc/soljson.js"),
    isSolcJs: true
  };
});

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: {
    version: "0.8.26",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    hardhat: {
      chainId: 31337
    },
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 31337
    }
  }
};
