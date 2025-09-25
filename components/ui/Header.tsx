'use client'

import { ConnectWalletButton } from '../wallet/ConnectWalletButton'
import { ThemeToggle } from './ThemeToggle'
import { SearchBar } from './SearchBar'
import { NotificationBell } from './NotificationBell'
import Link from 'next/link'
import { ChefHat } from 'lucide-react'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border z-50">
      <div className="flex h-full items-center justify-between px-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
          <ChefHat className="h-6 w-6 text-primary" />
          <span className="hidden sm:block">Culinary Clicks</span>
        </Link>

        {/* Search Bar - Hidden on mobile */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <SearchBar />
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          <NotificationBell />
          <ThemeToggle />
          <ConnectWalletButton />
        </div>
      </div>
    </header>
  )
}

