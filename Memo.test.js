# robinhood-chain-memo-program

On-chain memo/logging contract, adapted from the original Solana
Anchor-based memo program.

## What changed from the Solana version
- Anchor/Rust program → Solidity contract (`contracts/Memo.sol`), since
  Robinhood Chain is an EVM-compatible Arbitrum L2, not an SVM chain
- Anchor's account model → a simple append-only array + event, which is
  the closest EVM equivalent for "post a message, read it back later"
- Tooling: Hardhat instead of Anchor CLI

## Setup
```
npm install
cp .env.example .env   # fill in your RPC URL, chain ID, deployer key
npx hardhat compile
npx hardhat test
```

## Deploy
```
npx hardhat run scripts/deploy.js --network robinhoodChain
```
Grab the real RPC URL and chain ID for Robinhood Chain from its official
developer docs before deploying anywhere but a local Hardhat node — the
placeholder values in `hardhat.config.js` are not guaranteed correct.

## Scope
This contract only logs messages. It doesn't hold funds, doesn't have an
admin withdrawal function, and isn't where any treasury/trading logic
lives — that's intentional, so the on-chain footprint of this piece stays
small and easy to audit.
