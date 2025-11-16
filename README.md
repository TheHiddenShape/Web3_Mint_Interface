# Web3 Mint Interface

Minimalist web3 interface for minting ERC721 NFTs on Ethereum Mainnet and Sepolia Testnet.

## Description

This application allows users to connect their Web3 wallet (MetaMask, Rainbow, Coinbase Wallet, etc.) and mint ERC721 NFTs by specifying the recipient address. The interface features a visual indicator to view the active network (Mainnet or Sepolia) and tracks transaction status in real-time. It automatically adapts to the network selected in the user's wallet and uses the corresponding contract address.

## Prerequisites

- **Node.js** v18 or higher
- **npm** or **pnpm** or **yarn**
- **Web3 Wallet**: Browser extension (MetaMask, Rainbow, Coinbase Wallet, etc.)
- **ERC721 NFT Contracts** deployed on Mainnet and/or Sepolia

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your contract addresses:

```env
NEXT_PUBLIC_NFT_CONTRACT_ADDRESS_MAINNET=0x[MAINNET_CONTRACT]
NEXT_PUBLIC_NFT_CONTRACT_ADDRESS_SEPOLIA=0x[TESTNET_CONTRACT]
```

3. Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

Vercel deployment:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/web3mintinterface)

## Technologies

### Next.js 16

React framework with App Router for a modern and performant web application.

### Viem

Lightweight and performant TypeScript library for interacting with Ethereum. Viem provides:

- Type-safe TypeScript interface for contracts
- Optimized RPC call management
- Utilities for handling addresses, ABI, transactions
- Modern and lighter alternative to ethers.js

### Wagmi v2

React Hooks for Ethereum built on Viem.

| Hook                              | Functionality                                       |
|-----------------------------------|-----------------------------------------------------|
| `useAccount()`                    | Wallet connection management                        |
| `useConnect()`                    | Connect to wallets (injected, WalletConnect, etc.)  |
| `useChainId()`                    | Active network detection                            |
| `useWriteContract()`              | Blockchain writes                                   |
| `useWaitForTransactionReceipt()`  | Transaction tracking                                |

Wagmi also provides automatic cache and state management with React Query.

## License

MIT
