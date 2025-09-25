'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  ChefHat,
  Clock,
  Users,
  Download,
  Share2,
  Heart,
  Star,
  ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Recipe, RecipeMetadata } from '@/lib/types'

interface RecipeCardProps {
  recipe: Recipe & { metadata?: RecipeMetadata }
  variant?: 'nft' | 'downloadable'
  showActions?: boolean
  onDownload?: () => void
  onShare?: () => void
  onLike?: () => void
  onViewNFT?: () => void
  isLiked?: boolean
  likeCount?: number
  className?: string
}

export function RecipeCard({
  recipe,
  variant = 'downloadable',
  showActions = true,
  onDownload,
  onShare,
  onLike,
  onViewNFT,
  isLiked = false,
  likeCount = 0,
  className
}: RecipeCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false)

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    if (hours > 0) {
      return `${hours}h ${mins}m`
    }
    return `${mins}m`
  }

  return (
    <Card className={cn("overflow-hidden transition-all hover:shadow-lg", className)}>
      {/* Recipe Image */}
      <div className="relative aspect-video bg-muted">
        {recipe.imageUrl ? (
          <>
            <img
              src={recipe.imageUrl}
              alt={recipe.title}
              className={cn(
                "w-full h-full object-cover transition-opacity duration-300",
                imageLoaded ? "opacity-100" : "opacity-0"
              )}
              onLoad={() => setImageLoaded(true)}
            />
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <ChefHat className="h-8 w-8 text-muted-foreground animate-pulse" />
              </div>
            )}
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <ChefHat className="h-12 w-12 text-muted-foreground" />
          </div>
        )}

        {/* NFT Badge */}
        {variant === 'nft' && (
          <Badge className="absolute top-2 right-2 bg-gradient-to-r from-purple-500 to-pink-500">
            NFT
          </Badge>
        )}

        {/* Recipe Metadata Overlay */}
        {recipe.metadata && (
          <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-sm rounded-lg p-2">
            <div className="flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatTime(recipe.metadata.prepTime + recipe.metadata.cookTime)}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {recipe.metadata.servings}
                </div>
              </div>
              <Badge variant="secondary" className="text-xs">
                {recipe.metadata.difficulty}
              </Badge>
            </div>
          </div>
        )}
      </div>

      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg line-clamp-2">{recipe.title}</CardTitle>
            <CardDescription className="line-clamp-2 mt-1">
              {recipe.description}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        {/* Recipe Tags */}
        {recipe.metadata?.tags && recipe.metadata.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {recipe.metadata.tags.slice(0, 3).map((tag, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
            {recipe.metadata.tags.length > 3 && (
              <Badge variant="outline" className="text-xs">
                +{recipe.metadata.tags.length - 3}
              </Badge>
            )}
          </div>
        )}

        {/* Ingredients Preview */}
        <div className="text-sm text-muted-foreground">
          <div className="font-medium mb-1">Ingredients:</div>
          <div className="line-clamp-3">
            {recipe.ingredients.split('\n').slice(0, 3).join(', ')}
            {recipe.ingredients.split('\n').length > 3 && '...'}
          </div>
        </div>
      </CardContent>

      {showActions && (
        <CardFooter className="pt-0">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              {onLike && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLike}
                  className={cn(
                    "flex items-center gap-1",
                    isLiked && "text-red-500"
                  )}
                >
                  <Heart className={cn("h-4 w-4", isLiked && "fill-current")} />
                  <span className="text-xs">{likeCount}</span>
                </Button>
              )}

              {onShare && (
                <Button variant="ghost" size="sm" onClick={onShare}>
                  <Share2 className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {variant === 'nft' && onViewNFT && (
                <Button variant="outline" size="sm" onClick={onViewNFT}>
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View NFT
                </Button>
              )}

              {variant === 'downloadable' && onDownload && (
                <Button onClick={onDownload}>
                  <Download className="h-4 w-4 mr-1" />
                  Download
                </Button>
              )}
            </div>
          </div>
        </CardFooter>
      )}
    </Card>
  )
}

