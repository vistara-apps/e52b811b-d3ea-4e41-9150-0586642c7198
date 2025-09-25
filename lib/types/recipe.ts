import { Bytes32, Address } from './index'

export interface Recipe {
  recipeId: Bytes32
  streamId: Bytes32
  title: string
  description: string
  ingredients: string
  instructions: string
  imageUrl?: string
  isNFT: boolean
  nftContractAddress?: Address
  nftTokenId?: number
  createdAt: string
  updatedAt?: string
}

export interface RecipeWithStream extends Recipe {
  stream: {
    streamId: Bytes32
    title: string
    hostId: Bytes32
    hostName: string
  }
}

export interface RecipeNFT extends Recipe {
  nftContractAddress: Address
  nftTokenId: number
  owner: Address
  price?: number
  royaltyPercentage?: number
}

// Recipe categories
export enum RecipeCategory {
  APPETIZER = 'appetizer',
  MAIN_COURSE = 'main_course',
  DESSERT = 'dessert',
  BEVERAGE = 'beverage',
  BREAKFAST = 'breakfast',
  LUNCH = 'lunch',
  DINNER = 'dinner',
  SNACK = 'snack'
}

// Recipe difficulty levels
export enum DifficultyLevel {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced',
  EXPERT = 'expert'
}

// Recipe metadata
export interface RecipeMetadata {
  prepTime: number // in minutes
  cookTime: number // in minutes
  servings: number
  difficulty: DifficultyLevel
  category: RecipeCategory
  cuisine: string
  tags: string[]
  nutritionalInfo?: {
    calories?: number
    protein?: number
    carbs?: number
    fat?: number
  }
}

// Recipe card format for download
export interface RecipeCard {
  title: string
  description: string
  ingredients: string[]
  instructions: string[]
  imageUrl?: string
  metadata: RecipeMetadata
  chefName: string
  createdAt: string
}

// NFT minting parameters
export interface NFTMintParams {
  name: string
  description: string
  image: string
  attributes: {
    trait_type: string
    value: string
  }[]
  royaltyPercentage: number
}

