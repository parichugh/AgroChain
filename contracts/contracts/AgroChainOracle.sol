// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract AgroChainOracle is Ownable {
    // districtId => rainfall mm (scaled by 100 for decimals)
    mapping(string => uint256) public rainfallData;
    
    // districtId => temperature celsius (scaled by 100)
    mapping(string => uint256) public temperatureData;

    event WeatherUpdated(string districtId, uint256 rainfall, uint256 temperature, uint256 timestamp);

    constructor() Ownable(msg.sender) {}

    // Only owner (our backend node) can update this data
    function updateWeather(string memory districtId, uint256 rainfall, uint256 temperature) external onlyOwner {
        rainfallData[districtId] = rainfall;
        temperatureData[districtId] = temperature;
        
        emit WeatherUpdated(districtId, rainfall, temperature, block.timestamp);
    }

    function getRainfall(string memory districtId) external view returns (uint256) {
        return rainfallData[districtId];
    }

    function getTemperature(string memory districtId) external view returns (uint256) {
        return temperatureData[districtId];
    }
}
