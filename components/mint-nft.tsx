'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt, useChainId } from 'wagmi'
import { mainnet, sepolia } from 'wagmi/chains'

// ABI minimal pour la fonction mint
const NFT_ABI = [
  {
    name: 'mint',
    type: 'function',
    stateMutability: 'payable',
    inputs: [{ name: 'to', type: 'address' }],
    outputs: [],
  },
] as const

export function MintNFT() {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const [recipientAddress, setRecipientAddress] = useState('')

  // Sélection de l'adresse du contrat selon le réseau
  const NFT_CONTRACT_ADDRESS = (chainId === mainnet.id
    ? process.env.NEXT_PUBLIC_NFT_CONTRACT_ADDRESS_MAINNET
    : process.env.NEXT_PUBLIC_NFT_CONTRACT_ADDRESS_SEPOLIA) as `0x${string}` || '0x0000000000000000000000000000000000000000'

  const { data: hash, isPending, writeContract } = useWriteContract()

  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  })

  const handleMint = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!isConnected || !recipientAddress) return

    try {
      writeContract({
        address: NFT_CONTRACT_ADDRESS,
        abi: NFT_ABI,
        functionName: 'mint',
        args: [recipientAddress as `0x${string}`],
      })
    } catch (error) {
      console.error('Error minting NFT:', error)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleMint} className="space-y-6">
        <div className="space-y-2">
          <label
            htmlFor="address"
            className="block text-sm font-medium text-zinc-900 dark:text-zinc-100"
          >
            Recipient Address
          </label>
          <input
            id="address"
            type="text"
            placeholder="0x..."
            value={recipientAddress}
            onChange={(e) => setRecipientAddress(e.target.value)}
            disabled={!isConnected}
            className="w-full px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
          />
        </div>

        <button
          type="submit"
          disabled={!isConnected || isPending || isConfirming || !recipientAddress}
          className="w-full px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-lg hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending || isConfirming ? 'Minting...' : 'Mint NFT'}
        </button>

        {!isConnected && (
          <p className="text-center text-sm text-zinc-600 dark:text-zinc-400">
            Please connect your wallet to mint
          </p>
        )}

        {isSuccess && (
          <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <p className="text-sm text-green-800 dark:text-green-200">
              NFT minted successfully!
            </p>
            {hash && (
              <p className="text-xs text-green-600 dark:text-green-400 mt-1 break-all">
                TX: {hash}
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
