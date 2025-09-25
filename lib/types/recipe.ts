export interface Recipe {
  recipeId: string // bytes32
  streamId: string // bytes32, FK to Stream
  title: string
  description: string
  ingredients: string // text
  instructions: string // text
  imageUrl: string
  isNFT: boolean
  nftContractAddress?: string // address
  nftTokenId?: string // uint256
  createdAt: Date // timestamp
  // Additional fields for UI
  prepTime?: number // in minutes
  cookTime?: number // in minutes
  servings?: number
  difficulty?: 'easy' | 'medium' | 'hard'
  cuisine?: string
  tags?: string[]
  nutritionalInfo?: {
    calories?: number
    protein?: number
    carbs?: number
    fat?: number
  }
  // Relationships
  stream?: Stream
}

export interface RecipeCreateInput {
  streamId: string
  title: string
  description: string
  ingredients: string
  instructions: string
  imageUrl: string
  prepTime?: number
  cookTime?: number
  servings?: number
  difficulty?: 'easy' | 'medium' | 'hard'
  cuisine?: string
  tags?: string[]
  nutritionalInfo?: {
    calories?: number
    protein?: number
    carbs?: number
    fat?: number
  }
}

export interface RecipeUpdateInput {
  title?: string
  description?: string
  ingredients?: string
  instructions?: string
  imageUrl?: string
  prepTime?: number
  cookTime?: number
  servings?: number
  difficulty?: 'easy' | 'medium' | 'hard'
  cuisine?: string
  tags?: string[]
  nutritionalInfo?: {
    calories?: number
    protein?: number
    carbs?: number
    fat?: number
  }
}

