# Proof-of-Learning Soroban Contract — Deployment Guide

## Prerequisites

```bash
# Install Rust
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
rustup target add wasm32-unknown-unknown

# Install Soroban CLI
cargo install --locked soroban-cli
```

## 1. Build the Contract

```bash
cd contracts/proof-of-learning
cargo build --target wasm32-unknown-unknown --release
```

The WASM file will be at:
`target/wasm32-unknown-unknown/release/proof_of_learning.wasm`

## 2. Run Tests (Optional but Recommended)

```bash
cargo test
```

## 3. Configure Stellar Testnet Identity

```bash
# Create a new identity (or use existing Freighter key)
soroban keys generate deployer --network testnet

# Fund it with testnet XLM
soroban keys fund deployer --network testnet

# Verify address
soroban keys address deployer
```

## 4. Deploy the Contract

```bash
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/proof_of_learning.wasm \
  --source deployer \
  --network testnet
```

**Save the returned Contract ID** — you'll need it for the frontend.

## 5. Initialize the Contract

```bash
# Use your deployer address as admin
ADMIN_ADDRESS=$(soroban keys address deployer)

soroban contract invoke \
  --id <CONTRACT_ID> \
  --source deployer \
  --network testnet \
  -- \
  initialize \
  --admin $ADMIN_ADDRESS
```

## 6. Test: Add a Badge

```bash
soroban contract invoke \
  --id <CONTRACT_ID> \
  --source deployer \
  --network testnet \
  -- \
  add_badge \
  --admin $ADMIN_ADDRESS \
  --user <USER_STELLAR_ADDRESS> \
  --badge_name "Academic Excellence" \
  --score 85 \
  --project_type "academic"
```

## 7. Test: Query Badges

```bash
# Get badge count
soroban contract invoke \
  --id <CONTRACT_ID> \
  --network testnet \
  -- \
  get_badge_count \
  --user <USER_STELLAR_ADDRESS>

# Get all badges
soroban contract invoke \
  --id <CONTRACT_ID> \
  --network testnet \
  -- \
  get_all_badges \
  --user <USER_STELLAR_ADDRESS>

# Get all users (for recruiter dashboard)
soroban contract invoke \
  --id <CONTRACT_ID> \
  --network testnet \
  -- \
  get_all_users
```

## Contract Functions Summary

| Function | Access | Description |
|----------|--------|-------------|
| `initialize(admin)` | Once | Set admin address |
| `add_badge(admin, user, badge_name, score, project_type)` | Admin only | Store badge on-chain |
| `get_badge_count(user)` | Public | Number of badges |
| `get_badge(user, index)` | Public | Single badge by index |
| `get_all_badges(user)` | Public | All badges for profile |
| `get_all_users()` | Public | All users for recruiter view |
| `get_admin()` | Public | Current admin address |

## What to Send Back

After deployment, share:
1. **Contract ID** (the hash returned by `soroban contract deploy`)
2. **Admin address** (output of `soroban keys address deployer`)

I'll then wire these into the frontend for real on-chain interactions.
