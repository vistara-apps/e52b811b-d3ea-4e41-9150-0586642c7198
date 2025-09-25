'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Settings,
  SkipBack,
  SkipForward
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface VideoStreamPlayerProps {
  src?: string
  poster?: string
  isLive?: boolean
  title?: string
  streamerName?: string
  viewerCount?: number
  className?: string
  onClip?: (startTime: number, endTime: number) => void
  showControls?: boolean
  autoPlay?: boolean
}

export function VideoStreamPlayer({
  src,
  poster,
  isLive = false,
  title,
  streamerName,
  viewerCount = 0,
  className,
  onClip,
  showControls = true,
  autoPlay = false,
}: VideoStreamPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [showClipControls, setShowClipControls] = useState(false)
  const [clipStart, setClipStart] = useState<number | null>(null)
  const [clipEnd, setClipEnd] = useState<number | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedMetadata = () => {
      setDuration(video.duration)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime)
    }

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
    }
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return

    if (isPlaying) {
      video.pause()
    } else {
      video.play()
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return

    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  const toggleFullscreen = () => {
    const container = videoRef.current?.parentElement
    if (!container) return

    if (!isFullscreen) {
      if (container.requestFullscreen) {
        container.requestFullscreen()
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
    setIsFullscreen(!isFullscreen)
  }

  const skip = (seconds: number) => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = Math.max(0, Math.min(duration, video.currentTime + seconds))
  }

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleClipStart = () => {
    setClipStart(currentTime)
    setClipEnd(null)
  }

  const handleClipEnd = () => {
    if (clipStart !== null) {
      setClipEnd(currentTime)
    }
  }

  const handleCreateClip = () => {
    if (clipStart !== null && clipEnd !== null && onClip) {
      onClip(clipStart, clipEnd)
      setClipStart(null)
      setClipEnd(null)
      setShowClipControls(false)
    }
  }

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="p-0">
        <div className="relative bg-black">
          {/* Video Element */}
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            className="w-full aspect-video object-cover"
            autoPlay={autoPlay}
            playsInline
            onClick={togglePlay}
          />

          {/* Live Badge */}
          {isLive && (
            <Badge
              variant="destructive"
              className="absolute top-4 left-4 animate-pulse"
            >
              <div className="w-2 h-2 bg-white rounded-full mr-2" />
              LIVE
            </Badge>
          )}

          {/* Stream Info Overlay */}
          {(title || streamerName) && (
            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white">
              {title && <div className="font-semibold text-sm">{title}</div>}
              {streamerName && (
                <div className="text-xs text-gray-300">by {streamerName}</div>
              )}
              {viewerCount > 0 && (
                <div className="text-xs text-gray-300">{viewerCount} viewers</div>
              )}
            </div>
          )}

          {/* Clip Controls */}
          {showClipControls && (
            <div className="absolute bottom-20 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center gap-2 text-white text-sm">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleClipStart}
                  disabled={clipStart !== null}
                >
                  Start Clip
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={handleClipEnd}
                  disabled={clipStart === null}
                >
                  End Clip
                </Button>
                {clipStart !== null && clipEnd !== null && (
                  <Button
                    size="sm"
                    onClick={handleCreateClip}
                  >
                    Create Clip
                  </Button>
                )}
              </div>
              {clipStart !== null && (
                <div className="text-xs text-gray-300 mt-2">
                  Start: {formatTime(clipStart)}
                  {clipEnd && ` → End: ${formatTime(clipEnd)}`}
                </div>
              )}
            </div>
          )}

          {/* Video Controls */}
          {showControls && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => skip(-10)}
                    className="text-white hover:text-white hover:bg-white/20"
                  >
                    <SkipBack className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={togglePlay}
                    className="text-white hover:text-white hover:bg-white/20"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => skip(10)}
                    className="text-white hover:text-white hover:bg-white/20"
                  >
                    <SkipForward className="h-4 w-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={toggleMute}
                    className="text-white hover:text-white hover:bg-white/20"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  {!isLive && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowClipControls(!showClipControls)}
                      className="text-white hover:text-white hover:bg-white/20"
                    >
                      Clip
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={toggleFullscreen}
                    className="text-white hover:text-white hover:bg-white/20"
                  >
                    {isFullscreen ? <Minimize className="h-4 w-4" /> : <Maximize className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {/* Progress Bar */}
              {!isLive && (
                <div className="mt-2">
                  <div className="w-full bg-white/20 rounded-full h-1">
                    <div
                      className="bg-primary h-1 rounded-full transition-all duration-100"
                      style={{ width: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-300 mt-1">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

