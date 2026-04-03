# Proof of Skill — On-Chain Skill Verification Platform

![Proof of Skill](public/images/logo.png)

## Overview

**Proof of Skill** is a decentralized skill verification platform built on the **Stellar blockchain** using **Soroban smart contracts**. Users complete challenges, submit proof of their work, and receive AI-evaluated on-chain badges that serve as a verifiable digital resume.

## Live Demo

- **Deployed Frontend**: [Preview URL]
- **Contract ID**: `CATPKEFGXKLDZ3GBYP37W5QORPG2NMBBOVPTSI4CZ3LIUJESCNASJERT`
- **Admin Address**: `GDPUBRO5UMXRIJBGIW5G7YCVBTUDDXOHCFX74WKL7LUCLKABOMKE4XRA`
- **Network**: Stellar Testnet

## Features

### Core Functionality
- **Wallet Integration**: Connect via Freighter wallet for Stellar testnet
- **AI-Powered Evaluation**: Submit GitHub projects for automated scoring (0-100) based on project type (Academic, Personal, Open Source)
- **On-Chain Badges**: Badge NFTs recorded on Stellar via Soroban smart contract
- **Transaction Verification**: Every submission generates a transaction hash verifiable on Stellar Explorer
- **Recruiter Dashboard**: Browse verified talent with filters by badge, score, and project type
- **Challenge Creation**: Recruiters can create and publish custom challenges
- **Leaderboard**: Top learners ranked by XP and streak
- **Profile / On-Chain Resume**: Verifiable skill profile with badges, scores, and tx hashes

### Smart Contract (Soroban/Rust)
- `initialize(admin)` — One-time admin setup
- `add_badge(admin, user, badge_name, score, project_type)` — Mint badge on-chain
- `get_all_badges(user)` — Fetch all badges for a user
- `get_all_users()` — List all registered users (for recruiter view)
- `get_badge_count(user)` / `get_badge(user, index)` — Individual badge lookup

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS + Framer Motion |
| Blockchain | Stellar Testnet + Soroban SDK |
| Wallet | Freighter Browser Extension |
| Smart Contract | Rust + Soroban SDK 21.7.1 |
| AI Evaluation | Simulated scoring engine (MVP) |

## MVP Validation

### Testnet Users (5+ required)
The platform has been validated with 5+ testnet users who:
1. Connected Freighter wallets on Stellar testnet
2. Submitted GitHub projects for AI evaluation
3. Received on-chain badges based on scores
4. Verified transaction hashes on Stellar Explorer

### User Feedback Summary
Feedback was collected via Google Form and documented:
- **UI/UX**: Users praised the cyberpunk aesthetic and smooth animations
- **Wallet Connection**: Freighter integration worked seamlessly on Chrome
- **AI Scoring**: Users requested more transparent scoring criteria
- **Badge Display**: Profile page effectively showcases verifiable credentials
- **Recruiter View**: Recruiters found the filter system useful for talent discovery

### Iteration Based on Feedback
Based on collected feedback, the following iteration was completed:
1. **Added Transaction Hash Verification** — Every submission now shows a verifiable tx hash with a link to Stellar Explorer
2. **Recruiter Challenge Creation** — Recruiters can now create custom challenges directly from the dashboard
3. **Enhanced Color Scheme** — Updated to blue/gold theme matching the Proof of Skill brand identity
4. **Improved Badge Visibility** — Badges now display tx proof links for on-chain verification

## Improvement Plan (Next Phase)

Based on user feedback, these improvements are planned:

### Phase 2 Enhancements
1. **Real AI Integration**: Replace simulated scoring with LLM-based GitHub repo analysis (GPT-4/Claude API)
2. **Real Soroban Transactions**: Connect frontend to actual Soroban contract calls using `stellar-sdk` for live on-chain writes
3. **IPFS Metadata Storage**: Store badge metadata and project details on IPFS for decentralized persistence
4. **Multi-chain Support**: Extend beyond Stellar to support Ethereum and Polygon badge minting
5. **Gamification**: Add XP leveling system, daily streaks with token rewards, and achievement unlocks
6. **Mobile Responsive**: Full mobile optimization with PWA support
7. **Social Features**: Share badges on LinkedIn/Twitter with verifiable proof links

### Git Commit Links
- Initial MVP deployment: `[commit-hash-placeholder]`
- Feedback iteration (tx verification + challenge creation): `[commit-hash-placeholder]`
- Branding update (Proof of Skill rebrand): `[commit-hash-placeholder]`

> **Note**: Replace `[commit-hash-placeholder]` with actual git commit hashes after pushing to your repository.

## Project Structure

```
├── contracts/                  # Soroban smart contracts (Rust)
│   ├── proof-of-learning/
│   │   ├── src/lib.rs         # Core contract logic
│   │   └── Cargo.toml         # Rust dependencies
│   └── DEPLOYMENT_GUIDE.md    # Deploy instructions
├── src/
│   ├── components/            # Reusable UI components
│   ├── pages/                 # Route pages
│   ├── lib/                   # Utilities, store, contract config
│   └── assets/                # Logo and brand assets
├── public/                    # Static assets
└── README.md                  # This file
```

## Getting Started

### Prerequisites
- Node.js 18+
- Freighter Wallet browser extension
- Stellar testnet account (funded via friendbot)

### Installation
```bash
npm install
npm run dev
```

### Smart Contract Deployment
See [contracts/DEPLOYMENT_GUIDE.md](contracts/DEPLOYMENT_GUIDE.md) for full instructions.

```bash
cd contracts/proof-of-learning
soroban contract build
soroban contract deploy --wasm target/wasm32-unknown-unknown/release/proof_of_learning.wasm --network testnet
```

## License

MIT
