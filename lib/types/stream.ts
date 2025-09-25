import { Bytes32, Address } from './index'

export interface Stream {
  streamId: Bytes32
  hostId: Bytes32
  title: string
  description: string
  startTime: string
  endTime?: string
  isLive: boolean
  viewerCount: number
  ticketPrice?: number
  ticketToken?: Address
  createdAt: string
  updatedAt?: string
}

export interface StreamWithHost extends Stream {
  host: {
    userId: Bytes32
    fName: string
    profilePicUrl?: string
    bio?: string
  }
}

export interface StreamWithDetails extends StreamWithHost {
  clips?: Clip[]
  recipes?: Recipe[]
  currentRecipe?: Recipe
}

export interface StreamStats {
  totalViewers: number
  totalClips: number
  totalTips: number
  duration: number
  peakViewers: number
}

// Stream status enum
export enum StreamStatus {
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  ENDED = 'ended',
  CANCELLED = 'cancelled'
}

// Stream categories/cuisines
export enum CuisineType {
  ITALIAN = 'italian',
  FRENCH = 'french',
  ASIAN = 'asian',
  MEXICAN = 'mexican',
  AMERICAN = 'american',
  MEDITERRANEAN = 'mediterranean',
  INDIAN = 'indian',
  THAI = 'thai',
  JAPANESE = 'japanese',
  CHINESE = 'chinese',
  OTHER = 'other'
}

// Stream settings
export interface StreamSettings {
  isPrivate: boolean
  allowClipping: boolean
  allowTipping: boolean
  allowChat: boolean
  maxViewers?: number
  recordingEnabled: boolean
}

// Forward declarations
export interface Clip {
  clipId: Bytes32
  // ... other clip properties
}

export interface Recipe {
  recipeId: Bytes32
  // ... other recipe properties
}

