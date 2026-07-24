const hre = require("hardhat");

async function main() {
  const Memo = await hre.ethers.getContractFactory("Memo");
  const memo = await Memo.deploy();
  await memo.waitForDeployment();

  console.log("Memo deployed to:", await memo.getAddress());
  console.log("Set this as MEMO_CONTRACT_ADDRESS in the api repo's .env");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
