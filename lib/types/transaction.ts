export interface TippedTransaction {
  transactionId: string // bytes32
  tipperId: string // bytes32, FK to User
  hostId: string // bytes32, FK to User
  amount: number // uint256 (in wei)
  token: string // address (ERC20 token address)
  transactionHash: string // hash
  createdAt: Date // timestamp
  // Additional fields for UI
  tokenSymbol?: string
  tokenDecimals?: number
  usdValue?: number
  message?: string
  // Relationships
  tipper?: User
  host?: User
}

export interface TicketPurchase {
  purchaseId: string
  streamId: string
  buyerId: string
  amount: number // in wei
  token: string // ERC20 token address
  transactionHash: string
  createdAt: Date
  // Additional fields
  tokenSymbol?: string
  usdValue?: number
}

export interface NFTPurchase {
  purchaseId: string
  recipeId: string
  buyerId: string
  sellerId: string
  amount: number // in wei
  token: string // ERC20 token address
  transactionHash: string
  createdAt: Date
  // Additional fields
  tokenSymbol?: string
  usdValue?: number
  royaltyAmount?: number
}

export type TransactionType = 'tip' | 'ticket' | 'nft_purchase' | 'royalty'

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  token: string
  tokenSymbol?: string
  usdValue?: number
  transactionHash: string
  createdAt: Date
  fromUserId: string
  toUserId: string
  relatedEntityId: string // streamId, recipeId, etc.
  message?: string
}

