// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title EthicalNoticeRegistry
/// @notice Optional publisher-controlled registry for an authorized notice.
/// @dev This contract does not control DNS, hosting, domains, or website deployment.
contract EthicalNoticeRegistry {
    address public immutable publisher;
    string public noticeURI;
    bytes32 public noticeContentHash;
    uint256 public lastUpdated;

    event NoticePublished(
        address indexed publisher,
        string noticeURI,
        bytes32 indexed noticeContentHash,
        uint256 timestamp
    );

    error NotPublisher();
    error EmptyNoticeURI();

    constructor(string memory initialURI, bytes32 initialContentHash) {
        if (bytes(initialURI).length == 0) revert EmptyNoticeURI();
        publisher = msg.sender;
        noticeURI = initialURI;
        noticeContentHash = initialContentHash;
        lastUpdated = block.timestamp;
        emit NoticePublished(msg.sender, initialURI, initialContentHash, block.timestamp);
    }

    function updateNotice(string calldata newURI, bytes32 newContentHash) external {
        if (msg.sender != publisher) revert NotPublisher();
        if (bytes(newURI).length == 0) revert EmptyNoticeURI();

        noticeURI = newURI;
        noticeContentHash = newContentHash;
        lastUpdated = block.timestamp;
        emit NoticePublished(msg.sender, newURI, newContentHash, block.timestamp);
    }
}
