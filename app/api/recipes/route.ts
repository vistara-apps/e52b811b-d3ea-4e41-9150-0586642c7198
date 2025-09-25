import { NextRequest, NextResponse } from 'next/server'

// Mock data for demonstration - in production, this would connect to a database
const mockRecipes = [
  {
    recipeId: 'recipe1',
    streamId: '1',
    title: 'Homemade Ravioli with Sage Butter',
    description: 'Tender pasta pockets filled with ricotta and herbs, served with a sage brown butter sauce',
    ingredients: 'Flour, eggs, ricotta cheese, parmesan, fresh herbs, butter, sage leaves',
    instructions: '1. Make pasta dough... 2. Prepare filling... 3. Roll and cut pasta... 4. Cook in boiling water... 5. Prepare sage butter sauce...',
    imageUrl: '/recipes/ravioli.jpg',
    isNFT: false,
    nftContractAddress: null,
    nftTokenId: null,
    createdAt: new Date().toISOString(),
    metadata: {
      prepTime: 60,
      cookTime: 15,
      servings: 4,
      difficulty: 'intermediate',
      category: 'main_course',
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
    instructions: '1. Prepare sushi rice... 2. Cook shrimp tempura... 3. Roll sushi... 4. Slice and serve...',
    imageUrl: '/recipes/dragon-roll.jpg',
    isNFT: true,
    nftContractAddress: '0x1234567890123456789012345678901234567890',
    nftTokenId: 1,
    createdAt: new Date().toISOString(),
    metadata: {
      prepTime: 45,
      cookTime: 20,
      servings: 2,
      difficulty: 'advanced',
      category: 'main_course',
      cuisine: 'Japanese',
      tags: ['sushi', 'Japanese', 'seafood', 'tempura']
    }
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const streamId = searchParams.get('streamId')
    const isNFT = searchParams.get('isNFT')
    const cuisine = searchParams.get('cuisine')
    const limit = parseInt(searchParams.get('limit') || '10')

    let filteredRecipes = mockRecipes

    if (streamId) {
      filteredRecipes = filteredRecipes.filter(recipe => recipe.streamId === streamId)
    }

    if (isNFT !== null) {
      filteredRecipes = filteredRecipes.filter(recipe => recipe.isNFT === (isNFT === 'true'))
    }

    if (cuisine) {
      filteredRecipes = filteredRecipes.filter(recipe =>
        recipe.metadata?.cuisine?.toLowerCase() === cuisine.toLowerCase()
      )
    }

    // Limit results
    filteredRecipes = filteredRecipes.slice(0, limit)

    return NextResponse.json({
      success: true,
      data: filteredRecipes,
    })
  } catch (error) {
    console.error('Error fetching recipes:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      streamId,
      title,
      description,
      ingredients,
      instructions,
      imageUrl,
      isNFT = false,
      metadata
    } = body

    // Validate required fields
    if (!streamId || !title || !description || !ingredients || !instructions) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create new recipe (in production, save to database)
    const newRecipe = {
      recipeId: `recipe_${Date.now()}`,
      streamId,
      title,
      description,
      ingredients,
      instructions,
      imageUrl: imageUrl || null,
      isNFT,
      nftContractAddress: null,
      nftTokenId: null,
      createdAt: new Date().toISOString(),
      metadata: metadata || {
        prepTime: 30,
        cookTime: 30,
        servings: 4,
        difficulty: 'intermediate',
        category: 'main_course',
        cuisine: 'general',
        tags: []
      }
    }

    // In production, save to database
    mockRecipes.push(newRecipe)

    return NextResponse.json({
      success: true,
      data: newRecipe,
    })
  } catch (error) {
    console.error('Error creating recipe:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

