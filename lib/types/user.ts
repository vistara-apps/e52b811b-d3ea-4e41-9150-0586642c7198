import { Bytes32, Address } from './index'

export interface User {
  userId: Bytes32
  fName: string
  profilePicUrl?: string
  bio?: string
  walletAddress: Address
  followerCount: number
  followingCount: number
  createdAt: string
  updatedAt?: string
}

export interface UserProfile extends User {
  streams?: Stream[]
  recipes?: Recipe[]
  clips?: Clip[]
  tippedTransactions?: TippedTransaction[]
}

// User relationships and stats
export interface UserStats {
  totalStreams: number
  totalRecipes: number
  totalClips: number
  totalTipsReceived: number
  totalTipsSent: number
  followers: number
  following: number
}

// User preferences
export interface UserPreferences {
  notifications: {
    newFollowers: boolean
    streamStarts: boolean
    tips: boolean
    mentions: boolean
  }
  privacy: {
    profileVisibility: 'public' | 'private'
    showWalletAddress: boolean
  }
  theme: 'default' | 'celo' | 'solana' | 'base' | 'coinbase'
}

// Forward declarations for relationships
export interface Stream {
  streamId: Bytes32
  hostId: Bytes32
  // ... other stream properties
}

export interface Recipe {
  recipeId: Bytes32
  // ... other recipe properties
}

export interface Clip {
  clipId: Bytes32
  creatorId: Bytes32
  // ... other clip properties
}

export interface TippedTransaction {
  transactionId: Bytes32
  tipperId: Bytes32
  hostId: Bytes32
  // ... other transaction properties
}

