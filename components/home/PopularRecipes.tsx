'use client'

import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'
import { Star, Clock, Users } from 'lucide-react'
import Link from 'next/link'

const popularRecipes = [
  {
    id: '1',
    title: 'Homemade Pasta Carbonara',
    chef: 'Chef Mario',
    rating: 4.8,
    prepTime: '45 min',
    difficulty: 'Medium',
    image: '/api/placeholder/300/200',
    isNFT: true
  },
  {
    id: '2',
    title: 'Traditional Sushi Rolls',
    chef: 'Chef Sakura',
    rating: 4.9,
    prepTime: '60 min',
    difficulty: 'Hard',
    image: '/api/placeholder/300/200',
    isNFT: false
  },
  {
    id: '3',
    title: 'French Croissants',
    chef: 'Chef Pierre',
    rating: 4.7,
    prepTime: '120 min',
    difficulty: 'Expert',
    image: '/api/placeholder/300/200',
    isNFT: true
  }
]

export function PopularRecipes() {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Popular Recipes</h2>
          <Link href="/recipes">
            <Button variant="outline">View All Recipes</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRecipes.map((recipe) => (
            <Card key={recipe.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={recipe.image}
                  alt={recipe.title}
                  className="w-full h-48 object-cover"
                />
                {recipe.isNFT && (
                  <Badge className="absolute top-2 right-2 bg-purple-500">
                    NFT
                  </Badge>
                )}
              </div>

              <CardHeader>
                <CardTitle className="text-lg">{recipe.title}</CardTitle>
                <p className="text-sm text-muted-foreground">by {recipe.chef}</p>
              </CardHeader>

              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    {recipe.rating}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {recipe.prepTime}
                  </div>
                  <Badge variant="outline">{recipe.difficulty}</Badge>
                </div>

                <Link href={`/recipe/${recipe.id}`}>
                  <Button className="w-full">
                    View Recipe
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

