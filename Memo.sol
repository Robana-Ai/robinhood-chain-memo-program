{
  "name": "robinhood-chain-memo-program",
  "version": "0.1.0",
  "private": true,
  "description": "On-chain memo/logging contract for Blobana, adapted for Robinhood Chain (EVM/Arbitrum).",
  "scripts": {
    "compile": "hardhat compile",
    "test": "hardhat test",
    "deploy": "hardhat run scripts/deploy.js --network robinhoodChain"
  },
  "devDependencies": {
    "@nomicfoundation/hardhat-toolbox": "^5.0.0",
    "hardhat": "^2.22.0",
    "dotenv": "^16.4.5"
  }
}
