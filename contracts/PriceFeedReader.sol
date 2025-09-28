// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// Interface for the DIA Oracle contract on Aurora (Testnet)
interface IDIAOracle {
    // DIA's getValue returns (value, timestamp) for a given asset key (e.g. "ETH/USD")
    function getValue(string memory key) external view returns (uint128, uint128);
}

contract PriceFeedReader {
    IDIAOracle public diaOracle;       // Instance of DIA oracle contract
    address public owner;             // Contract owner (for admin rights)

    constructor(address oracleAddress) {
        diaOracle = IDIAOracle(oracleAddress);
        owner = msg.sender;
    }

    // Allow owner to update the oracle contract address if needed (e.g. if DIA updates it)
    function setOracleAddress(address newOracle) external {
        require(msg.sender == owner, "Only owner can update oracle address");
        diaOracle = IDIAOracle(newOracle);
    }

    // Fetch the latest ETH/USD price from DIA oracle.
    // Returns the price value and the last update timestamp.
    function getEthUsdPrice() external view returns (uint128 price, uint128 lastUpdate) {
        (uint128 value, uint128 timestamp) = diaOracle.getValue("ETH/USD");
        return (value, timestamp);
    }

    // Fetch the latest BTC/USD price from DIA oracle.
    function getBtcUsdPrice() external view returns (uint128 price, uint128 lastUpdate) {
        (uint128 value, uint128 timestamp) = diaOracle.getValue("BTC/USD");
        return (value, timestamp);
    }
}
