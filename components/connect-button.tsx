'use client'

import { useAccount, useConnect, useDisconnect, useChainId } from 'wagmi'
import { mainnet, sepolia } from 'wagmi/chains'

export function ConnectButton() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const chainId = useChainId()

  const getNetworkInfo = () => {
    if (chainId === mainnet.id) {
      return { name: 'Mainnet', color: 'bg-blue-500' }
    } else if (chainId === sepolia.id) {
      return { name: 'Sepolia', color: 'bg-purple-500' }
    }
    return { name: 'Unknown', color: 'bg-gray-500' }
  }

  if (isConnected && address) {
    const network = getNetworkInfo()

    return (
      <div className="flex items-center gap-3">
        {/* Network Badge */}
        <div className="flex items-center gap-2 px-4 py-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
          <div className="relative flex items-center justify-center">
            <div
              className={`w-2 h-2 rounded-full ${network.color}`}
              style={{
                animation: 'glow-pulse 2s ease-in-out infinite',
                color: network.color === 'bg-blue-500' ? 'rgb(59 130 246 / 0.5)' :
                       network.color === 'bg-purple-500' ? 'rgb(168 85 247 / 0.5)' :
                       'rgb(107 114 128 / 0.5)'
              }}
            />
          </div>
          <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {network.name}
          </span>
        </div>

        {/* Disconnect Button */}
        <button
          onClick={() => disconnect()}
          className="px-6 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-lg hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors font-medium"
        >
          {address.slice(0, 6)}...{address.slice(-4)}
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => connect({ connector: connectors[0] })}
      className="px-6 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black rounded-lg hover:bg-zinc-700 dark:hover:bg-zinc-300 transition-colors font-medium"
    >
      Connect Wallet
    </button>
  )
}
