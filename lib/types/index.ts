// Main types export file
export * from './user'
export * from './stream'
export * from './recipe'
export * from './clip'
export * from './transaction'

// Common utility types
export type Bytes32 = `0x${string}`
export type Address = `0x${string}`

// API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasNext: boolean
  hasPrev: boolean
}

// Form types
export interface CreateUserForm {
  fName: string
  profilePicUrl?: string
  bio?: string
}

export interface CreateStreamForm {
  title: string
  description: string
  ticketPrice?: number
  ticketToken?: Address
}

export interface CreateRecipeForm {
  title: string
  description: string
  ingredients: string
  instructions: string
  imageUrl?: string
  isNFT?: boolean
}

export interface CreateClipForm {
  startTime: number
  endTime: number
  title?: string
}

// Search and filter types
export interface SearchFilters {
  query?: string
  cuisine?: string
  location?: string
  minPrice?: number
  maxPrice?: number
  isLive?: boolean
  sortBy?: 'popularity' | 'recent' | 'price'
  sortOrder?: 'asc' | 'desc'
}

// Theme types
export type CulinaryTheme = 'default' | 'celo' | 'solana' | 'base' | 'coinbase'

