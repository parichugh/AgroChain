const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying contracts with account:", deployer.address);

  // Deploy Oracle
  const Oracle = await hre.ethers.getContractFactory("AgroChainOracle");
  const oracle = await Oracle.deploy();
  await oracle.waitForDeployment();
  const oracleAddress = await oracle.getAddress();
  console.log("AgroChainOracle deployed to:", oracleAddress);

  // Deploy Insurance
  const Insurance = await hre.ethers.getContractFactory("AgroChainInsurance");
  const insurance = await Insurance.deploy(oracleAddress);
  await insurance.waitForDeployment();
  const insuranceAddress = await insurance.getAddress();
  console.log("AgroChainInsurance deployed to:", insuranceAddress);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
