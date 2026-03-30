// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./AgroChainOracle.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract AgroChainInsurance is Ownable {
    AgroChainOracle public oracle;

    struct Policy {
        uint256 id;
        address farmer;
        string crop;
        string season;
        string districtId;
        uint256 premium;
        uint256 payoutAmount;
        uint256 rainfallThreshold; // triggers payout if rainfall < threshold
        bool isActive;
        bool isPayoutTriggered;
    }

    mapping(uint256 => Policy) public policies;
    uint256 public nextPolicyId;

    event PolicyPurchased(uint256 indexed policyId, address farmer, string crop);
    event PayoutTriggered(uint256 indexed policyId, address farmer, uint256 amount);

    constructor(address _oracleAddress) Ownable(msg.sender) {
        oracle = AgroChainOracle(_oracleAddress);
    }

    function purchasePolicy(
        string memory _crop,
        string memory _season,
        string memory _districtId,
        uint256 _payoutAmount,
        uint256 _rainfallThreshold
    ) external payable {
        // Require a mock premium payment of 0.001 ETH for MVP
        require(msg.value >= 0.001 ether, "Insufficient premium");

        policies[nextPolicyId] = Policy({
            id: nextPolicyId,
            farmer: msg.sender,
            crop: _crop,
            season: _season,
            districtId: _districtId,
            premium: msg.value,
            payoutAmount: _payoutAmount,
            rainfallThreshold: _rainfallThreshold,
            isActive: true,
            isPayoutTriggered: false
        });

        emit PolicyPurchased(nextPolicyId, msg.sender, _crop);
        nextPolicyId++;
    }

    function checkTrigger(uint256 _policyId) external {
        Policy storage policy = policies[_policyId];
        require(policy.isActive, "Policy inactive");
        require(!policy.isPayoutTriggered, "Already paid out");

        // Get latest weather from Oracle
        uint256 currentRainfall = oracle.getRainfall(policy.districtId);
        
        // Parametric trigger logic
        if (currentRainfall < policy.rainfallThreshold) {
            policy.isActive = false;
            policy.isPayoutTriggered = true;
            
            // Execute mock payout (in real world, this could transfer stablecoins or trigger off-chain UPI)
            payable(policy.farmer).transfer(policy.payoutAmount);
            
            emit PayoutTriggered(policy.id, policy.farmer, policy.payoutAmount);
        }
    }

    // Used for backend cron jobs to mass-check policies
    function checkMultipleTriggers(uint256[] calldata _policyIds) external {
        for (uint i = 0; i < _policyIds.length; i++) {
            this.checkTrigger(_policyIds[i]); 
        }
    }

    // Function to fund contract for payouts
    receive() external payable {}
}
