// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

interface IERC20 {
    function transfer(address to, uint256 amount) external returns (bool);
    function transferFrom(address from, address to, uint256 amount) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

/// @title Hulli Demo Vault
/// @notice THIS IS A TESTNET DEMO CONTRACT, NOT A REAL YIELD SOURCE.
/// Real yield-bearing stablecoins (sUSDS, sDAI) only exist on Base mainnet.
/// This vault exists so Hulli's cash-out demo can show a redeemable balance
/// that grows, without pretending testnet has organic yield. Growth is
/// triggered by `demoAccrue`, not earned from any lending market, and it can
/// only ever promise what the vault's own token balance can actually pay out
/// on redemption — see the reserve check below. Never deploy this to mainnet
/// and never call it "interest" or a real yield rate.
contract HulliDemoVault {
    IERC20 public immutable asset;
    address public immutable operator;

    uint256 public totalShares;
    uint256 public totalAssetsHeld;
    mapping(address => uint256) public sharesOf;

    uint256 public constant MAX_ACCRUE_BPS = 500; // 5% per call, demo pacing only
    uint256 private locked;

    event Deposit(address indexed user, uint256 assets, uint256 shares);
    event Redeem(address indexed user, uint256 shares, uint256 assets);
    event ReserveTopUp(address indexed from, uint256 assets);
    event DemoAccrue(uint256 bps, uint256 addedAssets, uint256 newTotalAssets);

    error ZeroAmount();
    error InsufficientShares();
    error AccrueTooLarge();
    error InsufficientReserve();
    error Reentrant();
    error TransferFailed();

    modifier nonReentrant() {
        if (locked == 1) revert Reentrant();
        locked = 1;
        _;
        locked = 0;
    }

    constructor(address assetAddress) {
        asset = IERC20(assetAddress);
        operator = msg.sender;
    }

    function convertToShares(uint256 assets) public view returns (uint256) {
        if (totalShares == 0 || totalAssetsHeld == 0) return assets;
        return (assets * totalShares) / totalAssetsHeld;
    }

    function convertToAssets(uint256 shares) public view returns (uint256) {
        if (totalShares == 0) return 0;
        return (shares * totalAssetsHeld) / totalShares;
    }

    /// @notice Real, unbacked USDC sitting in this contract beyond what
    /// current shares are owed. `demoAccrue` can never promise more than this.
    function reserveAvailable() public view returns (uint256) {
        uint256 balance = asset.balanceOf(address(this));
        if (balance <= totalAssetsHeld) return 0;
        return balance - totalAssetsHeld;
    }

    function deposit(uint256 assets) external nonReentrant returns (uint256 shares) {
        if (assets == 0) revert ZeroAmount();
        shares = convertToShares(assets);
        if (!asset.transferFrom(msg.sender, address(this), assets)) revert TransferFailed();
        totalAssetsHeld += assets;
        totalShares += shares;
        sharesOf[msg.sender] += shares;
        emit Deposit(msg.sender, assets, shares);
    }

    function redeem(uint256 shares) external nonReentrant returns (uint256 assets) {
        if (shares == 0) revert ZeroAmount();
        if (sharesOf[msg.sender] < shares) revert InsufficientShares();
        assets = convertToAssets(shares);
        sharesOf[msg.sender] -= shares;
        totalShares -= shares;
        totalAssetsHeld -= assets;
        if (!asset.transfer(msg.sender, assets)) revert TransferFailed();
        emit Redeem(msg.sender, shares, assets);
    }

    /// @notice Anyone can trigger this during a demo so the balance visibly
    /// grows. It never fabricates value: it can only raise totalAssetsHeld up
    /// to what `operator` has already deposited as reserve via `topUpReserve`,
    /// so every redemption this enables stays fully payable.
    function demoAccrue(uint256 bps) external nonReentrant {
        if (bps == 0 || bps > MAX_ACCRUE_BPS) revert AccrueTooLarge();
        uint256 added = (totalAssetsHeld * bps) / 10_000;
        if (added > reserveAvailable()) revert InsufficientReserve();
        totalAssetsHeld += added;
        emit DemoAccrue(bps, added, totalAssetsHeld);
    }

    /// @notice Operator-funded reserve that backs `demoAccrue`. Anyone may
    /// call this, but in practice only the operator keeps it funded.
    function topUpReserve(uint256 assets) external nonReentrant {
        if (assets == 0) revert ZeroAmount();
        if (!asset.transferFrom(msg.sender, address(this), assets)) revert TransferFailed();
        emit ReserveTopUp(msg.sender, assets);
    }
}
