'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Scissors, Share2, Download } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ClipButtonProps {
  variant?: 'active' | 'inactive'
  onClip?: () => void
  onShare?: () => void
  onDownload?: () => void
  clipCount?: number
  isLoading?: boolean
  className?: string
}

export function ClipButton({
  variant = 'inactive',
  onClip,
  onShare,
  onDownload,
  clipCount = 0,
  isLoading = false,
  className
}: ClipButtonProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="relative">
      <Button
        variant={variant === 'active' ? 'default' : 'outline'}
        size="sm"
        onClick={onClip}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        disabled={isLoading}
        className={cn(
          "flex items-center gap-2 transition-all duration-200",
          variant === 'active' && "bg-primary text-primary-foreground hover:bg-primary/90",
          className
        )}
      >
        <Scissors className={cn(
          "h-4 w-4 transition-transform duration-200",
          isHovered && "scale-110"
        )} />
        <span className="hidden sm:inline">
          {isLoading ? 'Clipping...' : 'Clip'}
        </span>
        {clipCount > 0 && (
          <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
            {clipCount}
          </Badge>
        )}
      </Button>

      {/* Action Menu */}
      {isHovered && (onShare || onDownload) && (
        <div className="absolute top-full mt-2 left-0 bg-background border rounded-lg shadow-lg p-2 z-10 min-w-[120px]">
          <div className="flex flex-col gap-1">
            {onShare && (
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onShare()
                }}
                className="justify-start h-8 px-2"
              >
                <Share2 className="h-3 w-3 mr-2" />
                Share
              </Button>
            )}
            {onDownload && (
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation()
                  onDownload()
                }}
                className="justify-start h-8 px-2"
              >
                <Download className="h-3 w-3 mr-2" />
                Download
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

