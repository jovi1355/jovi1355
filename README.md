# Ethereum Local Network

A complete local Ethereum development network built with Hardhat.

## Requirements

- Node.js 18 or newer
- npm
- Docker (optional)

## Setup

```bash
npm install
```

## Run

Compile contracts:

```bash
npm run compile
```

Run tests:

```bash
npm run test
```

Start a local Ethereum node on `http://127.0.0.1:8545`:

```bash
npm run node
```

In a second terminal, deploy `Counter.sol`:

```bash
npm run deploy
```

The local network uses chain ID `31337` and provides ten prefunded test accounts.

## Project structure

- `contracts/Counter.sol` - example Solidity contract
- `scripts/deploy.js` - contract deployment script
- `test/Counter.test.js` - contract tests
- `hardhat.config.js` - network and compiler configuration
