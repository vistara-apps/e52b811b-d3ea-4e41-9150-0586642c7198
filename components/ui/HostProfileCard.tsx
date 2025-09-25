'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import {
  ChefHat,
  Users,
  Star,
  TrendingUp,
  Calendar,
  MapPin,
  ExternalLink
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { User, UserStats } from '@/lib/types'

interface HostProfileCardProps {
  user: User
  stats?: UserStats
  variant?: 'mini' | 'detailed'
  showFollowButton?: boolean
  isFollowing?: boolean
  onFollow?: () => void
  onViewProfile?: () => void
  className?: string
}

export function HostProfileCard({
  user,
  stats,
  variant = 'mini',
  showFollowButton = true,
  isFollowing = false,
  onFollow,
  onViewProfile,
  className
}: HostProfileCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`
    }
    return num.toString()
  }

  if (variant === 'mini') {
    return (
      <Card className={cn("overflow-hidden", className)}>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src={user.profilePicUrl} />
              <AvatarFallback>
                {user.fName.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold truncate">{user.fName}</h3>
                <ChefHat className="h-4 w-4 text-primary" />
              </div>
              {user.bio && (
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {user.bio}
                </p>
              )}
              <div className="flex items-center gap-4 mt-1">
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Users className="h-3 w-3" />
                  {formatNumber(user.followerCount)}
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Star className="h-3 w-3" />
                  {stats?.totalRecipes || 0}
                </div>
              </div>
            </div>
            {showFollowButton && onFollow && (
              <Button
                variant={isFollowing ? "outline" : "default"}
                size="sm"
                onClick={onFollow}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={user.profilePicUrl} />
            <AvatarFallback className="text-lg">
              {user.fName.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <CardTitle className="text-xl">{user.fName}</CardTitle>
              <ChefHat className="h-5 w-5 text-primary" />
            </div>
            {user.bio && (
              <CardDescription className="text-base mb-2">
                {user.bio}
              </CardDescription>
            )}
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {formatNumber(user.followerCount)} followers
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                {formatNumber(user.followingCount)} following
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            {showFollowButton && onFollow && (
              <Button
                variant={isFollowing ? "outline" : "default"}
                onClick={onFollow}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Button>
            )}
            {onViewProfile && (
              <Button variant="outline" onClick={onViewProfile}>
                <ExternalLink className="h-4 w-4 mr-2" />
                View Profile
              </Button>
            )}
          </div>
        </div>
      </CardHeader>

      {stats && (
        <CardContent className="pt-0">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {formatNumber(stats.totalStreams)}
              </div>
              <div className="text-sm text-muted-foreground">Streams</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {formatNumber(stats.totalRecipes)}
              </div>
              <div className="text-sm text-muted-foreground">Recipes</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {formatNumber(stats.totalTipsReceived)}
              </div>
              <div className="text-sm text-muted-foreground">Tips Received</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">
                {formatNumber(stats.totalClips)}
              </div>
              <div className="text-sm text-muted-foreground">Clips Created</div>
            </div>
          </div>

          {/* Achievement Progress */}
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Recipe Master</span>
                <span>{stats.totalRecipes}/10 recipes</span>
              </div>
              <Progress value={(stats.totalRecipes / 10) * 100} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Stream Star</span>
                <span>{stats.totalStreams}/25 streams</span>
              </div>
              <Progress value={(stats.totalStreams / 25) * 100} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Community Builder</span>
                <span>{stats.followers}/100 followers</span>
              </div>
              <Progress value={(stats.followers / 100) * 100} className="h-2" />
            </div>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            {stats.totalStreams >= 10 && (
              <Badge variant="secondary">
                <TrendingUp className="h-3 w-3 mr-1" />
                Rising Chef
              </Badge>
            )}
            {stats.totalTipsReceived >= 100 && (
              <Badge variant="secondary">
                <Star className="h-3 w-3 mr-1" />
                Tip Champion
              </Badge>
            )}
            {stats.totalRecipes >= 5 && (
              <Badge variant="secondary">
                <ChefHat className="h-3 w-3 mr-1" />
                Recipe Creator
              </Badge>
            )}
          </div>
        </CardContent>
      )}
    </Card>
  )
}

