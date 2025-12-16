// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract GameCharacterCollectionERC1155 is ERC1155, Ownable {
    uint256 public constant WARRIOR = 0;
    uint256 public constant MAGE = 1;
    uint256 public constant ROGUE = 2;
    uint256 public constant PALADIN = 3;
    uint256 public constant CLERIC = 4;
    uint256 public constant RANGER = 5;
    uint256 public constant BARD = 6;
    uint256 public constant DRUID = 7;
    uint256 public constant MONK = 8;
    uint256 public constant SORCERER = 9;

    constructor(
        address initialOwner
    )
        ERC1155("https://YOUR_IPFS_GATEWAY/ipfs/YOUR_METADATA_CID/{id}.json")
        Ownable(initialOwner)
    {}

    function setURI(string memory newuri) public onlyOwner {
        _setURI(newuri);
    }

    function mint(
        address account,
        uint256 id,
        uint256 amount,
        bytes memory data
    ) public onlyOwner {
        _mint(account, id, amount, data);
    }

    function mintBatch(
        address to,
        uint256[] memory ids,
        uint256[] memory amounts,
        bytes memory data
    ) public onlyOwner {
        _mintBatch(to, ids, amounts, data);
    }
}
