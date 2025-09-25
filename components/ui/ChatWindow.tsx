'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { MessageCircle, Send, Minimize2, Maximize2, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChatMessage {
  id: string
  userId: string
  username: string
  avatar?: string
  message: string
  timestamp: Date
  type?: 'message' | 'tip' | 'system'
  tipAmount?: number
  tipToken?: string
}

interface ChatWindowProps {
  messages: ChatMessage[]
  onSendMessage: (message: string) => void
  onSendTip?: (amount: number, message?: string) => void
  currentUser?: {
    id: string
    username: string
    avatar?: string
  }
  isLive?: boolean
  viewerCount?: number
  variant?: 'live' | 'collapsed'
  className?: string
}

export function ChatWindow({
  messages,
  onSendMessage,
  onSendTip,
  currentUser,
  isLive = false,
  viewerCount = 0,
  variant = 'live',
  className
}: ChatWindowProps) {
  const [isCollapsed, setIsCollapsed] = useState(variant === 'collapsed')
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    onSendMessage(newMessage.trim())
    setNewMessage('')
    inputRef.current?.focus()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const getMessageTypeStyles = (type?: string) => {
    switch (type) {
      case 'tip':
        return 'bg-gradient-to-r from-pink-500/10 to-purple-500/10 border-pink-500/20'
      case 'system':
        return 'bg-muted/50 text-muted-foreground'
      default:
        return ''
    }
  }

  if (isCollapsed) {
    return (
      <div className={cn("fixed bottom-4 right-4 z-50", className)}>
        <Button
          onClick={() => setIsCollapsed(false)}
          className="rounded-full h-12 w-12 p-0 shadow-lg"
        >
          <MessageCircle className="h-5 w-5" />
          {messages.length > 0 && (
            <Badge
              variant="destructive"
              className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
            >
              {messages.length}
            </Badge>
          )}
        </Button>
      </div>
    )
  }

  return (
    <div className={cn(
      "flex flex-col bg-background border rounded-lg shadow-lg overflow-hidden",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b bg-muted/50">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4" />
          <span className="font-medium">Live Chat</span>
          {isLive && (
            <Badge variant="secondary" className="text-xs">
              {viewerCount} viewers
            </Badge>
          )}
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(true)}
          className="h-6 w-6 p-0"
        >
          <Minimize2 className="h-3 w-3" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-3 h-64">
        <div className="space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex gap-2 text-sm",
                getMessageTypeStyles(message.type)
              )}
            >
              <Avatar className="h-6 w-6 flex-shrink-0">
                <AvatarImage src={message.avatar} />
                <AvatarFallback className="text-xs">
                  {message.username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-xs">
                    {message.username}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {formatTime(message.timestamp)}
                  </span>
                  {message.type === 'tip' && message.tipAmount && (
                    <Badge variant="secondary" className="text-xs">
                      <Heart className="h-3 w-3 mr-1" />
                      {message.tipAmount} {message.tipToken}
                    </Badge>
                  )}
                </div>
                <p className="text-sm break-words">{message.message}</p>
              </div>
            </div>
          ))}
          {messages.length === 0 && (
            <div className="text-center text-muted-foreground text-sm py-8">
              No messages yet. Be the first to say hello! 👋
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-3 border-t">
        <div className="flex gap-2">
          <Input
            ref={inputRef}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type a message..."
            className="flex-1"
            disabled={!currentUser}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!newMessage.trim() || !currentUser}
            size="sm"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        {!currentUser && (
          <p className="text-xs text-muted-foreground mt-2">
            Connect your wallet to join the chat
          </p>
        )}
      </div>
    </div>
  )
}

