'use client'

import { useState } from 'react'
import { AppShell } from '@/components/ui/AppShell'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { VideoStreamPlayer } from '@/components/ui/VideoStreamPlayer'
import { HostProfileCard } from '@/components/ui/HostProfileCard'
import { RecipeCard } from '@/components/ui/RecipeCard'
import { TipButton } from '@/components/wallet/TipButton'
import { TicketBuyButton } from '@/components/wallet/TicketBuyButton'
import {
  ChefHat,
  Play,
  Users,
  Star,
  TrendingUp,
  Clock,
  MapPin
} from 'lucide-react'
import Link from 'next/link'

// Mock data for demonstration
const featuredStreams = [
  {
    id: '1',
    title: 'Italian Pasta Masterclass',
    host: {
      userId: 'host1',
      fName: 'Marco',
      profilePicUrl: '/avatars/marco.jpg',
      bio: 'Professional Italian chef with 15 years experience',
      followerCount: 12500,
      followingCount: 234
    },
    isLive: true,
    viewerCount: 1247,
    ticketPrice: 5,
    description: 'Learn to make authentic Italian pasta from scratch',
    cuisine: 'Italian',
    startTime: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Sushi Rolling Workshop',
    host: {
      userId: 'host2',
      fName: 'Sakura',
      profilePicUrl: '/avatars/sakura.jpg',
      bio: 'Japanese cuisine expert and sushi master',
      followerCount: 8900,
      followingCount: 156
    },
    isLive: false,
    viewerCount: 0,
    ticketPrice: 8,
    description: 'Master the art of sushi rolling with fresh ingredients',
    cuisine: 'Japanese',
    startTime: new Date(Date.now() + 3600000).toISOString() // 1 hour from now
  }
]

const featuredRecipes = [
  {
    recipeId: 'recipe1',
    streamId: '1',
    title: 'Homemade Ravioli with Sage Butter',
    description: 'Tender pasta pockets filled with ricotta and herbs, served with a sage brown butter sauce',
    ingredients: 'Flour, eggs, ricotta cheese, parmesan, fresh herbs, butter, sage leaves',
    instructions: '1. Make pasta dough... 2. Prepare filling... 3. Roll and cut pasta...',
    imageUrl: '/recipes/ravioli.jpg',
    isNFT: false,
    createdAt: new Date().toISOString(),
    metadata: {
      prepTime: 60,
      cookTime: 15,
      servings: 4,
      difficulty: 'intermediate' as const,
      category: 'main_course' as const,
      cuisine: 'Italian',
      tags: ['pasta', 'Italian', 'homemade', 'vegetarian']
    }
  },
  {
    recipeId: 'recipe2',
    streamId: '2',
    title: 'Dragon Roll Sushi',
    description: 'Crispy shrimp tempura roll with avocado and cucumber, topped with eel sauce',
    ingredients: 'Sushi rice, nori, shrimp, avocado, cucumber, tempura batter, eel sauce',
    instructions: '1. Prepare sushi rice... 2. Cook shrimp tempura... 3. Roll sushi...',
    imageUrl: '/recipes/dragon-roll.jpg',
    isNFT: true,
    nftContractAddress: '0x123...',
    nftTokenId: 1,
    createdAt: new Date().toISOString(),
    metadata: {
      prepTime: 45,
      cookTime: 20,
      servings: 2,
      difficulty: 'advanced' as const,
      category: 'main_course' as const,
      cuisine: 'Japanese',
      tags: ['sushi', 'Japanese', 'seafood', 'tempura']
    }
  }
]

const topChefs = [
  {
    userId: 'chef1',
    fName: 'Chef Antonio',
    profilePicUrl: '/avatars/antonio.jpg',
    bio: 'Michelin-starred chef specializing in Mediterranean cuisine',
    followerCount: 45600,
    followingCount: 89,
    stats: {
      totalStreams: 45,
      totalRecipes: 23,
      totalTipsReceived: 1250,
      totalClips: 89,
      followers: 45600
    }
  },
  {
    userId: 'chef2',
    fName: 'Chef Maria',
    profilePicUrl: '/avatars/maria.jpg',
    bio: 'Pastry chef and dessert specialist with global recognition',
    followerCount: 32100,
    followingCount: 67,
    stats: {
      totalStreams: 32,
      totalRecipes: 67,
      totalTipsReceived: 890,
      totalClips: 156,
      followers: 32100
    }
  }
]

export default function HomePage() {
  const [selectedStream, setSelectedStream] = useState(featuredStreams[0])

  return (
    <AppShell>
      <div className="container mx-auto px-4 py-8 space-y-12">
        {/* Hero Section */}
        <section className="text-center py-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Culinary Clicks
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Clip, Cook, Connect: Your Live Culinary Studio. Join live cooking sessions,
              clip your favorite recipes, and engage with culinary creators worldwide.
            </p>
            <div className="flex gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/discover">
                  <Play className="h-5 w-5 mr-2" />
                  Explore Streams
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/streams/create">
                  <ChefHat className="h-5 w-5 mr-2" />
                  Start Streaming
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Live Stream */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Featured Live Stream</h2>
            <Badge variant="secondary" className="text-sm">
              <TrendingUp className="h-4 w-4 mr-1" />
              Trending Now
            </Badge>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <VideoStreamPlayer
                src="/streams/sample-stream.mp4"
                isLive={selectedStream.isLive}
                title={selectedStream.title}
                streamerName={selectedStream.host.fName}
                viewerCount={selectedStream.viewerCount}
                onClip={(start, end) => {
                  console.log('Clip created:', { start, end })
                }}
              />
            </div>

            <div className="space-y-6">
              <HostProfileCard
                user={selectedStream.host}
                variant="detailed"
                showFollowButton={true}
              />

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Stream Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4" />
                    <span>{selectedStream.cuisine} Cuisine</span>
                  </div>
                  <p className="text-muted-foreground">
                    {selectedStream.description}
                  </p>

                  <div className="flex gap-2 pt-4">
                    <TicketBuyButton
                      streamId={selectedStream.id}
                      streamTitle={selectedStream.title}
                      ticketPrice={selectedStream.ticketPrice}
                      isLive={selectedStream.isLive}
                      viewerCount={selectedStream.viewerCount}
                    />
                    <TipButton
                      hostId={selectedStream.host.userId}
                      hostName={selectedStream.host.fName}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Upcoming Streams */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Upcoming Streams</h2>
            <Button variant="outline" asChild>
              <Link href="/discover">View All</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredStreams.slice(1).map((stream) => (
              <Card key={stream.id} className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-muted relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <div className="absolute top-2 right-2">
                    <Badge variant="secondary">
                      {new Date(stream.startTime).toLocaleDateString()}
                    </Badge>
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{stream.title}</CardTitle>
                  <CardDescription>{stream.description}</CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary-foreground">
                          {stream.host.fName.charAt(0)}
                        </span>
                      </div>
                      <span className="text-sm font-medium">{stream.host.fName}</span>
                    </div>
                    <Badge variant="outline">
                      {stream.ticketPrice} ETH
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Recipes */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Featured Recipes</h2>
            <Button variant="outline" asChild>
              <Link href="/recipes">View All Recipes</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.recipeId}
                recipe={recipe}
                variant={recipe.isNFT ? 'nft' : 'downloadable'}
                onDownload={() => console.log('Download recipe:', recipe.recipeId)}
                onShare={() => console.log('Share recipe:', recipe.recipeId)}
                onLike={() => console.log('Like recipe:', recipe.recipeId)}
                onViewNFT={recipe.isNFT ? () => console.log('View NFT:', recipe.nftTokenId) : undefined}
              />
            ))}
          </div>
        </section>

        {/* Top Chefs */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">Top Chefs</h2>
            <Button variant="outline" asChild>
              <Link href="/chefs">View All Chefs</Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {topChefs.map((chef) => (
              <HostProfileCard
                key={chef.userId}
                user={chef}
                stats={chef.stats}
                variant="detailed"
                showFollowButton={true}
              />
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="text-center py-12 bg-muted/50 rounded-lg">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Cooking?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join our community of culinary creators and food enthusiasts.
            Share your passion, learn new techniques, and connect with fellow chefs.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/auth">
                <ChefHat className="h-5 w-5 mr-2" />
                Become a Chef
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/discover">
                <Users className="h-5 w-5 mr-2" />
                Join Community
              </Link>
            </Button>
          </div>
        </section>
      </div>
    </AppShell>
  )
}

