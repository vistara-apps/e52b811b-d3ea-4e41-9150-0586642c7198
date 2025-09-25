export interface Stream {
  streamId: string // bytes32
  hostId: string // bytes32, FK to User
  title: string
  description: string
  startTime: Date // timestamp
  endTime?: Date // timestamp
  isLive: boolean
  viewerCount: number // uint256
  ticketPrice?: number // uint256 (in wei)
  ticketToken?: string // address (ERC20 token address)
  createdAt: Date // timestamp
  // Additional fields for UI
  thumbnailUrl?: string
  tags?: string[]
  cuisine?: string
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  duration?: number // in minutes
  maxParticipants?: number
  currentParticipants?: number
  // Relationships
  host?: User
  clips?: Clip[]
  recipes?: Recipe[]
}

export interface StreamCreateInput {
  title: string
  description: string
  startTime: Date
  ticketPrice?: number
  ticketToken?: string
  thumbnailUrl?: string
  tags?: string[]
  cuisine?: string
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  duration?: number
  maxParticipants?: number
}

export interface StreamUpdateInput {
  title?: string
  description?: string
  startTime?: Date
  endTime?: Date
  isLive?: boolean
  ticketPrice?: number
  ticketToken?: string
  thumbnailUrl?: string
  tags?: string[]
  cuisine?: string
  difficulty?: 'beginner' | 'intermediate' | 'advanced'
  duration?: number
  maxParticipants?: number
}

