// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract KrumpSoul {
    struct Soul {
        address owner;
        string characterName;
        string fam;
        string clipCID;
        string soulSheetCID;
        bytes32 metadataHash;
        uint256 parentTokenId;
        bool verified;
        uint256 mintedAt;
    }

    uint256 private _nextTokenId = 1;
    mapping(uint256 => Soul) public souls;
    mapping(uint256 => uint256[]) private _children;

    event SoulMinted(uint256 indexed tokenId, address indexed owner, uint256 indexed parentTokenId);
    event LineageCosigned(uint256 indexed childTokenId, uint256 indexed parentTokenId, address indexed cosigner);
    event MetadataUpdated(uint256 indexed tokenId, bytes32 newHash, string newCID, bytes proof);
    event Transferred(uint256 indexed tokenId, address indexed from, address indexed to);

    function mint(
        string calldata characterName,
        string calldata fam,
        string calldata clipCID,
        string calldata soulSheetCID,
        bytes32 metadataHash,
        uint256 parentTokenId
    ) external returns (uint256 tokenId) {
        if (parentTokenId != 0) {
            require(souls[parentTokenId].owner != address(0), "Parent missing");
        }
        tokenId = _nextTokenId++;
        souls[tokenId] = Soul({
            owner: msg.sender,
            characterName: characterName,
            fam: fam,
            clipCID: clipCID,
            soulSheetCID: soulSheetCID,
            metadataHash: metadataHash,
            parentTokenId: parentTokenId,
            verified: parentTokenId == 0,
            mintedAt: block.timestamp
        });
        if (parentTokenId != 0) _children[parentTokenId].push(tokenId);
        emit SoulMinted(tokenId, msg.sender, parentTokenId);
    }

    function cosign(uint256 childTokenId) external {
        Soul storage child = souls[childTokenId];
        require(child.owner != address(0), "Child missing");
        require(!child.verified, "Already verified");
        require(child.parentTokenId != 0, "No parent");
        require(souls[child.parentTokenId].owner == msg.sender, "Not parent owner");
        child.verified = true;
        emit LineageCosigned(childTokenId, child.parentTokenId, msg.sender);
    }

    function updateEncryptedMetadata(
        uint256 tokenId,
        bytes32 newHash,
        string calldata newCID,
        bytes calldata proof
    ) external {
        Soul storage soul = souls[tokenId];
        require(soul.owner == msg.sender, "Not owner");
        soul.metadataHash = newHash;
        soul.soulSheetCID = newCID;
        emit MetadataUpdated(tokenId, newHash, newCID, proof);
    }

    function transfer(uint256 tokenId, address to) external {
        Soul storage soul = souls[tokenId];
        require(soul.owner == msg.sender, "Not owner");
        address from = soul.owner;
        soul.owner = to;
        emit Transferred(tokenId, from, to);
    }

    function childrenOf(uint256 tokenId) external view returns (uint256[] memory) {
        return _children[tokenId];
    }
}
