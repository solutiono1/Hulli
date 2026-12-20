// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

// `hardhat test` needs the native @nomicfoundation/edr binary, which Windows
// Application Control blocks on this development machine (unsigned native
// module). Rather than weaken that policy, this suite is run inside WSL
// (Ubuntu), where the Linux build of that binary isn't subject to the
// Windows host's policy at all. All 5 tests pass there as of 2026-12-20 (see
// internal/BUILDPLAN.md). Deployment still uses solc-js + viem directly (see
// scripts/compile.cjs, scripts/deploy.cjs) rather than the Hardhat CLI.
import { Test } from "forge-std/Test.sol";
import { HulliDemoVault } from "./HulliDemoVault.sol";

contract MockUSDC {
    mapping(address => uint256) public balanceOf;

    function mint(address to, uint256 amount) external {
        balanceOf[to] += amount;
    }

    function transfer(address to, uint256 amount) external returns (bool) {
        balanceOf[msg.sender] -= amount;
        balanceOf[to] += amount;
        return true;
    }

    function transferFrom(address from, address to, uint256 amount) external returns (bool) {
        balanceOf[from] -= amount;
        balanceOf[to] += amount;
        return true;
    }
}

contract HulliDemoVaultTest is Test {
    MockUSDC usdc;
    HulliDemoVault vault;
    address alice = address(0xA11CE);
    address bob = address(0xB0B);

    function setUp() public {
        usdc = new MockUSDC();
        vault = new HulliDemoVault(address(usdc));
        usdc.mint(alice, 1_000e6);
        usdc.mint(bob, 1_000e6);
        vm.prank(alice);
        usdc.transfer(address(this), 0); // no-op, just to touch alice balance path
    }

    function test_DepositMintsSharesOneToOneInitially() public {
        vm.startPrank(alice);
        _approveViaTransferFrom(alice, address(vault), 100e6);
        uint256 shares = vault.deposit(100e6);
        vm.stopPrank();
        assertEq(shares, 100e6);
        assertEq(vault.sharesOf(alice), 100e6);
        assertEq(vault.totalAssetsHeld(), 100e6);
    }

    function test_RedeemReturnsDepositedAssets() public {
        vm.startPrank(alice);
        _approveViaTransferFrom(alice, address(vault), 100e6);
        vault.deposit(100e6);
        uint256 assetsOut = vault.redeem(100e6);
        vm.stopPrank();
        assertEq(assetsOut, 100e6);
        assertEq(usdc.balanceOf(alice), 1_000e6);
    }

    function test_DemoAccrueRequiresReserve() public {
        vm.startPrank(alice);
        _approveViaTransferFrom(alice, address(vault), 100e6);
        vault.deposit(100e6);
        vm.stopPrank();

        vm.expectRevert(HulliDemoVault.InsufficientReserve.selector);
        vault.demoAccrue(500);
    }

    function test_DemoAccrueGrowsRedeemableValueWhenReserveFunded() public {
        vm.startPrank(alice);
        _approveViaTransferFrom(alice, address(vault), 100e6);
        vault.deposit(100e6);
        vm.stopPrank();

        vm.startPrank(bob);
        _approveViaTransferFrom(bob, address(vault), 50e6);
        vault.topUpReserve(50e6);
        vm.stopPrank();

        vault.demoAccrue(500); // 5% of 100e6 = 5e6, well within the 50e6 reserve
        assertEq(vault.totalAssetsHeld(), 105e6);

        vm.prank(alice);
        uint256 assetsOut = vault.redeem(100e6);
        assertEq(assetsOut, 105e6);
    }

    function test_DemoAccrueRejectsAboveMaxBps() public {
        vm.startPrank(alice);
        _approveViaTransferFrom(alice, address(vault), 100e6);
        vault.deposit(100e6);
        vm.stopPrank();

        vm.expectRevert(HulliDemoVault.AccrueTooLarge.selector);
        vault.demoAccrue(501);
    }

    // MockUSDC has no allowance concept, so "approval" here is a no-op; this
    // helper just documents the step a real ERC20 flow would need.
    function _approveViaTransferFrom(address, address, uint256) internal pure {}
}
