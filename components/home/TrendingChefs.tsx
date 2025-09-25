'use client'

import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Star, Users, ChefHat } from 'lucide-react'
import Link from 'next/link'

const trendingChefs = [
  {
    id: '1',
    name: 'Chef Mario',
    specialty: 'Italian Cuisine',
    rating: 4.9,
    followers: 15420,
    streamsHosted: 45,
    avatar: '/api/placeholder/100/100',
    isVerified: true
  },
  {
    id: '2',
    name: 'Chef Sakura',
    specialty: 'Japanese Cuisine',
    rating: 4.8,
    followers: 12890,
    streamsHosted: 38,
    avatar: '/api/placeholder/100/100',
    isVerified: true
  },
  {
    id: '3',
    name: 'Chef Pierre',
    specialty: 'French Pastry',
    rating: 4.9,
    followers: 18750,
    streamsHosted: 52,
    avatar: '/api/placeholder/100/100',
    isVerified: true
  }
]

export function TrendingChefs() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Trending Chefs</h2>
          <Link href="/chefs">
            <Button variant="outline">View All Chefs</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingChefs.map((chef) => (
            <Card key={chef.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="text-center">
                <div className="relative mx-auto mb-4">
                  <img
                    src={chef.avatar}
                    alt={chef.name}
                    className="w-20 h-20 rounded-full object-cover mx-auto"
                  />
                  {chef.isVerified && (
                    <Badge className="absolute -bottom-1 -right-1 bg-blue-500">
                      ✓
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-xl">{chef.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{chef.specialty}</p>
              </CardHeader>

              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-center mb-4">
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{chef.rating}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Rating</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Users className="h-4 w-4" />
                      <span className="font-semibold">{(chef.followers / 1000).toFixed(1)}K</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Followers</p>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-4">
                  <ChefHat className="h-4 w-4" />
                  {chef.streamsHosted} streams hosted
                </div>

                <Link href={`/profile/${chef.id}`}>
                  <Button className="w-full">
                    View Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

