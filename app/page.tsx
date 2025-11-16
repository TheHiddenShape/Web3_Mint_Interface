import { ConnectButton } from "@/components/connect-button";
import { MintNFT } from "@/components/mint-nft";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-black">
      {/* Connect Wallet Button - Top Right */}
      <div className="absolute top-8 right-8">
        <ConnectButton />
      </div>

      {/* Mint NFT Section - Center */}
      <main className="flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">
              Mint Your NFT
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Create and mint your ERC721 NFT
            </p>
          </div>

          <MintNFT />
        </div>
      </main>
    </div>
  );
}
