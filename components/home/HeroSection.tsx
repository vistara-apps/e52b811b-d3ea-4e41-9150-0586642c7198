'use client'

import { Button } from '../ui/Button'
import { ChefHat, Play, Users } from 'lucide-react'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="p-4 bg-primary/10 rounded-full">
            <ChefHat className="h-12 w-12 text-primary" />
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          Clip, Cook, Connect
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Your Live Culinary Studio. Join exclusive cooking sessions, clip your favorite moments,
          and own unique recipes as NFTs.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/discover">
            <Button size="lg" className="flex items-center gap-2">
              <Play className="h-5 w-5" />
              Explore Live Streams
            </Button>
          </Link>
          <Link href="/streams/create">
            <Button size="lg" variant="outline" className="flex items-center gap-2">
              <ChefHat className="h-5 w-5" />
              Start Cooking
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="bg-card p-6 rounded-lg border">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
              <Play className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Live Clipping</h3>
            <p className="text-sm text-muted-foreground">
              Capture and share the perfect recipe moments from live streams
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Exclusive Rooms</h3>
            <p className="text-sm text-muted-foreground">
              Join ticketed virtual cooking sessions with your favorite chefs
            </p>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4 mx-auto">
              <ChefHat className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">NFT Recipes</h3>
            <p className="text-sm text-muted-foreground">
              Own unique recipes as NFTs with verifiable provenance
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

