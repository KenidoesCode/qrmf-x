// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract QRMFRevenue {
    mapping(address => uint256) public revenueBalances;
    event Paid(address indexed payer, uint256 amount, string note);

    // permissionless payable function anyone (middleware) can call
    function payForQuantumVerification(address beneficiary, string calldata note) external payable {
        require(msg.value > 0, "fee required");
        revenueBalances[beneficiary] += msg.value;
        emit Paid(msg.sender, msg.value, note);
    }

    // anyone can withdraw their balance
    function withdraw(address payable to) external {
        uint256 amt = revenueBalances[msg.sender];
        require(amt > 0, "no funds");
        revenueBalances[msg.sender] = 0;
        (bool s, ) = to.call{value: amt}("");
        require(s, "withdraw failed");
    }

    // helper to view contract balance
    function contractBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
