import { Bytes32 } from './index'

export interface Clip {
  clipId: Bytes32
  streamId: Bytes32
  creatorId: Bytes32
  startTime: number // timestamp in seconds
  endTime: number // timestamp in seconds
  title?: string
  description?: string
  shareableUrl: string
  thumbnailUrl?: string
  duration: number // in seconds
  viewCount: number
  likeCount: number
  createdAt: string
  updatedAt?: string
}

export interface ClipWithCreator extends Clip {
  creator: {
    userId: Bytes32
    fName: string
    profilePicUrl?: string
  }
}

export interface ClipWithStream extends ClipWithCreator {
  stream: {
    streamId: Bytes32
    title: string
    hostId: Bytes32
    hostName: string
  }
}

// Clip processing status
export enum ClipProcessingStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed'
}

// Clip metadata
export interface ClipMetadata {
  videoFormat: string
  videoCodec: string
  audioCodec: string
  resolution: string
  bitrate: number
  fileSize: number
}

// Clip creation parameters
export interface ClipCreationParams {
  streamId: Bytes32
  startTime: number
  endTime: number
  title?: string
  description?: string
}

// Clip sharing options
export interface ClipShareOptions {
  platforms: ('twitter' | 'facebook' | 'instagram' | 'tiktok' | 'farcaster')[]
  includeTimestamp: boolean
  includeWatermark: boolean
  customMessage?: string
}

// Clip analytics
export interface ClipAnalytics {
  views: number
  likes: number
  shares: number
  comments: number
  watchTime: number // total seconds watched
  completionRate: number // percentage who watched to end
  topReferrers: {
    platform: string
    count: number
  }[]
}

