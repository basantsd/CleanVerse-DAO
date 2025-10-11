import { ethers } from "hardhat";

async function main() {
  console.log("Starting deployment...");

  // AgentRegistry deployment
  const AgentRegistry = await ethers.getContractFactory("AgentRegistry");
  const agentRegistry = await AgentRegistry.deploy();
  await agentRegistry.waitForDeployment();
  console.log("AgentRegistry deployed to:", await agentRegistry.getAddress());

  // MemoryStorage deployment
  const MemoryStorage = await ethers.getContractFactory("MemoryStorage");
  const memoryStorage = await MemoryStorage.deploy(await agentRegistry.getAddress());
  await memoryStorage.waitForDeployment();
  console.log("MemoryStorage deployed to:", await memoryStorage.getAddress());

  console.log("\n✅ Deployment complete!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });