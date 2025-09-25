import { createConfig, http } from 'wagmi'
import { base } from 'wagmi/chains'
import { coinbaseWallet, metaMask, walletConnect } from 'wagmi/connectors'

const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || 'your-walletconnect-project-id'

export const config = createConfig({
  chains: [base],
  connectors: [
    coinbaseWallet({
      appName: 'Culinary Clicks',
      appLogoUrl: 'https://culinary-clicks.com/logo.png',
    }),
    metaMask(),
    walletConnect({ projectId }),
  ],
  transports: {
    [base.id]: http(),
  },
})

// Base network configuration
export const BASE_CONFIG = {
  chainId: 8453,
  rpcUrl: process.env.NEXT_PUBLIC_BASE_RPC_URL || 'https://mainnet.base.org',
  blockExplorer: 'https://basescan.org',
}

// Supported tokens on Base
export const SUPPORTED_TOKENS = {
  ETH: {
    address: '0x0000000000000000000000000000000000000000' as const,
    symbol: 'ETH',
    name: 'Ethereum',
    decimals: 18,
    isNative: true,
  },
  USDC: {
    address: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913' as const,
    symbol: 'USDC',
    name: 'USD Coin',
    decimals: 6,
    isNative: false,
  },
  DAI: {
    address: '0x50c5725949A6F0c72E6C4a641F24049A917DB0Cb' as const,
    symbol: 'DAI',
    name: 'Dai Stablecoin',
    decimals: 18,
    isNative: false,
  },
}

// Wallet connection utilities
export const connectWallet = async (connectorId: string) => {
  try {
    // Implementation will be added when we integrate wagmi hooks
    console.log('Connecting wallet:', connectorId)
  } catch (error) {
    console.error('Failed to connect wallet:', error)
    throw error
  }
}

export const disconnectWallet = async () => {
  try {
    // Implementation will be added when we integrate wagmi hooks
    console.log('Disconnecting wallet')
  } catch (error) {
    console.error('Failed to disconnect wallet:', error)
    throw error
  }
}

// Balance checking utilities
export const getTokenBalance = async (address: string, tokenAddress: string) => {
  // Implementation will be added when we integrate wagmi hooks
  console.log('Getting balance for:', address, tokenAddress)
  return '0'
}

export const getNativeBalance = async (address: string) => {
  // Implementation will be added when we integrate wagmi hooks
  console.log('Getting native balance for:', address)
  return '0'
}

