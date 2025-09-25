'use client'

import { Bell } from 'lucide-react'
import { Button } from './Button'
import { Badge } from './Badge'

interface NotificationBellProps {
  notificationCount?: number
}

export function NotificationBell({ notificationCount = 0 }: NotificationBellProps) {
  return (
    <Button variant="ghost" size="sm" className="relative h-9 w-9 px-0">
      <Bell className="h-4 w-4" />
      {notificationCount > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
        >
          {notificationCount > 99 ? '99+' : notificationCount}
        </Badge>
      )}
      <span className="sr-only">Notifications</span>
    </Button>
  )
}

