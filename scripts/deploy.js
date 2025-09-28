const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying PriceFeedReader contract to Aurora Testnet...");

  // DIA Oracle address on Aurora Testnet
  // For mainnet: 0xf4e9C0697c6B35fbDe5a17DB93196Afd7aDFe84f
  // For testnet: This needs to be updated with the actual DIA oracle testnet address
  // You can find this at: https://docs.aurora.dev/dev-tools/oracles or https://docs.diadata.org/
  const DIA_ORACLE_ADDRESS = "0x0000000000000000000000000000000000000000"; // Replace with actual testnet oracle address

  if (DIA_ORACLE_ADDRESS === "0x0000000000000000000000000000000000000000") {
    console.log("⚠️  Using placeholder oracle address. Please update with actual DIA oracle testnet address.");
    console.log("   You can find the correct address at:");
    console.log("   - Aurora docs: https://docs.aurora.dev/dev-tools/oracles");
    console.log("   - DIA docs: https://docs.diadata.org/");
  }

  const PriceFeedReader = await ethers.getContractFactory("PriceFeedReader");
  const priceFeedReader = await PriceFeedReader.deploy(DIA_ORACLE_ADDRESS);

  await priceFeedReader.waitForDeployment();

  const contractAddress = await priceFeedReader.getAddress();
  console.log("PriceFeedReader deployed to:", contractAddress);

  // Verify the contract was deployed successfully by testing a function call
  try {
    const [ethPrice, ethTimestamp] = await priceFeedReader.getEthUsdPrice();
    console.log("ETH/USD Price:", ethPrice.toString(), "Last updated:", new Date(Number(ethTimestamp) * 1000).toLocaleString());

    const [btcPrice, btcTimestamp] = await priceFeedReader.getBtcUsdPrice();
    console.log("BTC/USD Price:", btcPrice.toString(), "Last updated:", new Date(Number(btcTimestamp) * 1000).toLocaleString());
  } catch (error) {
    console.log("Note: Could not fetch prices yet - make sure the DIA oracle address is correct");
    console.log("Error:", error.message);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
