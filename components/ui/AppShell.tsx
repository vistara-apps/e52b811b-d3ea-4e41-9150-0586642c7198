'use client'

import { ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Navigation } from './Navigation'
import { Header } from './Header'

interface AppShellProps {
  children: ReactNode
  className?: string
  showNavigation?: boolean
  showHeader?: boolean
}

export function AppShell({
  children,
  className,
  showNavigation = true,
  showHeader = true,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      {showHeader && <Header />}
      <div className="flex">
        {showNavigation && <Navigation />}
        <main className={cn(
          "flex-1 min-h-[calc(100vh-4rem)]",
          showNavigation && "ml-64", // Adjust based on navigation width
          className
        )}>
          {children}
        </main>
      </div>
    </div>
  )
}

