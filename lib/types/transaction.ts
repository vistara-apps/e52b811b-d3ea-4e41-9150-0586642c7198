import { Bytes32, Address } from './index'

export interface TippedTransaction {
  transactionId: Bytes32
  tipperId: Bytes32
  hostId: Bytes32
  amount: number // in wei or smallest unit
  token: Address // ERC-20 token address
  tokenSymbol: string
  tokenDecimals: number
  transactionHash: string
  blockNumber?: number
  gasUsed?: number
  gasPrice?: number
  createdAt: string
  status: TransactionStatus
}

export interface TicketPurchaseTransaction extends TippedTransaction {
  streamId: Bytes32
  ticketPrice: number
  accessGranted: boolean
  accessExpiresAt?: string
}

export interface NFTMintTransaction extends TippedTransaction {
  recipeId: Bytes32
  nftContractAddress: Address
  nftTokenId: number
  mintPrice?: number
}

// Transaction status
export enum TransactionStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

// Supported tokens for tipping
export interface SupportedToken {
  address: Address
  symbol: string
  name: string
  decimals: number
  logoUrl?: string
  isNative: boolean
}

// Coinbase Commerce charge data
export interface CoinbaseCharge {
  id: string
  resource: string
  code: string
  name: string
  description: string
  logo_url?: string
  hosted_url: string
  created_at: string
  expires_at: string
  confirmed_at?: string
  checkout: {
    id: string
  }
  timeline: Array<{
    time: string
    status: string
  }>
  metadata: Record<string, any>
  pricing_type: string
  payments: Array<{
    network: string
    transaction_id: string
    value: {
      local: {
        amount: string
        currency: string
      }
      crypto: {
        amount: string
        currency: string
      }
    }
    block: {
      height?: number
      hash?: string
      confirmations: number
      confirmations_required: number
    }
  }>
  addresses: Record<string, string>
}

// Transaction creation parameters
export interface TipParams {
  hostId: Bytes32
  amount: number
  tokenAddress: Address
  message?: string
}

export interface TicketPurchaseParams {
  streamId: Bytes32
  amount: number
  tokenAddress: Address
}

// Transaction history filters
export interface TransactionFilters {
  userId?: Bytes32
  tokenAddress?: Address
  status?: TransactionStatus
  dateFrom?: string
  dateTo?: string
  minAmount?: number
  maxAmount?: number
}

// Transaction analytics
export interface TransactionAnalytics {
  totalVolume: number
  totalTransactions: number
  averageTipAmount: number
  topTokens: {
    tokenAddress: Address
    tokenSymbol: string
    volume: number
    count: number
  }[]
  dailyVolume: {
    date: string
    volume: number
    count: number
  }[]
}

