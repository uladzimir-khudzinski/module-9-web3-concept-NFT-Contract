const hre = require("hardhat");

async function main() {
    const [deployer] = await hre.ethers.getSigners();

    console.log("Deploying contracts with the account:", deployer.address);

    const SoulboundToken = await hre.ethers.getContractFactory("SoulboundVisitCardERC721");
    const soulboundToken = await SoulboundToken.deploy(deployer.address);
    await soulboundToken.waitForDeployment();
    const soulboundAddress = await soulboundToken.getAddress();
    console.log(`SoulboundVisitCardERC721 deployed to: ${soulboundAddress}`);

    const GameItems = await hre.ethers.getContractFactory("GameCharacterCollectionERC1155");
    const gameItems = await GameItems.deploy(deployer.address);
    await gameItems.waitForDeployment();
    const gameItemsAddress = await gameItems.getAddress();
    console.log(`GameCharacterCollectionERC1155 deployed to: ${gameItemsAddress}`);

    console.log("Minting Soulbound Visit Card...");

    const visitCardURI = "https://ipfs.io/ipfs/QmSomeHash/visit-card.json";
    const tx1 = await soulboundToken.safeMint(deployer.address, visitCardURI);
    await tx1.wait();
    console.log("Minted Soulbound Card to:", deployer.address);

    console.log("Batch minting Game Characters...");
    const ids = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    const amounts = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
    const tx2 = await gameItems.mintBatch(deployer.address, ids, amounts, "0x");
    await tx2.wait();
    console.log("Batch minted 10 Game Characters to:", deployer.address);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
