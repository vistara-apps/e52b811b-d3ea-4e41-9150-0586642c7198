export interface User {
  userId: string // bytes32
  fName: string
  profilePicUrl: string
  bio: string
  walletAddress: string // address
  followerCount: number // uint256
  followingCount: number // uint256
  createdAt: Date // timestamp
  // Relationships
  streams?: Stream[]
  recipesAsNFT?: Recipe[]
  tippedTransactions?: TippedTransaction[]
}

export interface UserProfile extends User {
  isFollowing?: boolean
  isFollowedBy?: boolean
  totalTipsReceived?: number
  totalStreamsHosted?: number
  averageRating?: number
}

