'use client'

import { AppShell } from '../components/ui/AppShell'
import { HeroSection } from '../components/home/HeroSection'
import { FeaturedStreams } from '../components/home/FeaturedStreams'
import { PopularRecipes } from '../components/home/PopularRecipes'
import { TrendingChefs } from '../components/home/TrendingChefs'

export default function HomePage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <HeroSection />
        <FeaturedStreams />
        <PopularRecipes />
        <TrendingChefs />
      </div>
    </AppShell>
  )
}

