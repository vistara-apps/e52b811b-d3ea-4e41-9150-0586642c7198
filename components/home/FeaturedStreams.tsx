'use client'

import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Play, Users, Clock } from 'lucide-react'
import Link from 'next/link'

const featuredStreams = [
  {
    id: '1',
    title: 'Italian Pasta Masterclass',
    host: 'Chef Mario',
    viewers: 1247,
    duration: '2h 30m',
    cuisine: 'Italian',
    thumbnail: '/api/placeholder/400/225',
    isLive: true,
    ticketPrice: '5 USDC'
  },
  {
    id: '2',
    title: 'Sushi Rolling Workshop',
    host: 'Chef Sakura',
    viewers: 892,
    duration: '1h 45m',
    cuisine: 'Japanese',
    thumbnail: '/api/placeholder/400/225',
    isLive: true,
    ticketPrice: '8 USDC'
  },
  {
    id: '3',
    title: 'French Pastry Secrets',
    host: 'Chef Pierre',
    viewers: 654,
    duration: '3h 15m',
    cuisine: 'French',
    thumbnail: '/api/placeholder/400/225',
    isLive: false,
    ticketPrice: '12 USDC'
  }
]

export function FeaturedStreams() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Featured Live Streams</h2>
          <Link href="/discover">
            <Button variant="outline">View All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredStreams.map((stream) => (
            <Card key={stream.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={stream.thumbnail}
                  alt={stream.title}
                  className="w-full h-48 object-cover"
                />
                {stream.isLive && (
                  <Badge className="absolute top-2 left-2 bg-red-500">
                    <Play className="h-3 w-3 mr-1" />
                    LIVE
                  </Badge>
                )}
                <div className="absolute bottom-2 left-2">
                  <Badge variant="secondary">{stream.cuisine}</Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-lg">{stream.title}</CardTitle>
                <p className="text-sm text-muted-foreground">by {stream.host}</p>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {stream.viewers.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {stream.duration}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-primary">{stream.ticketPrice}</span>
                  <Link href={`/stream/${stream.id}`}>
                    <Button size="sm">
                      {stream.isLive ? 'Join Live' : 'View Details'}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

