export interface Clip {
  clipId: string // bytes32
  streamId: string // bytes32, FK to Stream
  creatorId: string // bytes32, FK to User
  startTime: Date // timestamp
  endTime: Date // timestamp
  shareableUrl: string
  createdAt: Date // timestamp
  // Additional fields for UI
  title?: string
  description?: string
  thumbnailUrl?: string
  duration: number // in seconds
  viewCount?: number
  likeCount?: number
  // Relationships
  stream?: Stream
  creator?: User
}

export interface ClipCreateInput {
  streamId: string
  startTime: Date
  endTime: Date
  title?: string
  description?: string
  thumbnailUrl?: string
}

export interface ClipUpdateInput {
  title?: string
  description?: string
  thumbnailUrl?: string
}

