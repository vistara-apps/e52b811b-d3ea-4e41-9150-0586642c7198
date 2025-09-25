'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Ticket, Clock, Users } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { createTicketCharge } from '@/lib/wallet/coinbase-pay'
import { TicketPurchaseParams } from '@/lib/types'

interface TicketBuyButtonProps {
  streamId: string
  streamTitle: string
  ticketPrice?: number
  ticketToken?: string
  isLive?: boolean
  viewerCount?: number
  variant?: 'default' | 'outline' | 'secondary'
  size?: 'default' | 'sm' | 'lg'
  className?: string
}

export function TicketBuyButton({
  streamId,
  streamTitle,
  ticketPrice,
  ticketToken = 'ETH',
  isLive = false,
  viewerCount = 0,
  variant = 'default',
  size = 'default',
  className
}: TicketBuyButtonProps) {
  const { isConnected } = useAccount()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handlePurchase = async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!ticketPrice || ticketPrice <= 0) {
      toast.error('Invalid ticket price')
      return
    }

    setIsLoading(true)
    try {
      const ticketParams: TicketPurchaseParams = {
        streamId: streamId as any, // Type assertion for demo
        amount: ticketPrice,
        tokenAddress: '0x0000000000000000000000000000000000000000', // ETH
      }

      const charge = await createTicketCharge(ticketParams)

      // Redirect to Coinbase Commerce checkout
      window.open(charge.hosted_url, '_blank')

      toast.success('Ticket purchase initiated! Complete the payment in the new window.')

      setIsOpen(false)
    } catch (error) {
      console.error('Failed to purchase ticket:', error)
      toast.error('Failed to purchase ticket')
    } finally {
      setIsLoading(false)
    }
  }

  if (!ticketPrice || ticketPrice <= 0) {
    return (
      <Button variant="outline" size={size} disabled className={className}>
        <Ticket className="h-4 w-4 mr-2" />
        Free Access
      </Button>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant={variant}
          size={size}
          className={className}
          disabled={!isConnected}
        >
          <Ticket className="h-4 w-4 mr-2" />
          Buy Ticket - {ticketPrice} {ticketToken}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Purchase Stream Ticket</DialogTitle>
          <DialogDescription>
            Get exclusive access to this live cooking session
          </DialogDescription>
        </DialogHeader>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {streamTitle}
              {isLive && (
                <Badge variant="destructive" className="animate-pulse">
                  <div className="w-2 h-2 bg-white rounded-full mr-1" />
                  LIVE
                </Badge>
              )}
            </CardTitle>
            <CardDescription>
              Join this exclusive culinary experience
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="h-4 w-4" />
                {viewerCount} viewers
              </div>
              {isLive && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Live now
                </div>
              )}
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Ticket Price</span>
                <span className="text-lg font-bold">
                  {ticketPrice} {ticketToken}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                One-time purchase for lifetime access to this session
              </p>
            </div>
          </CardContent>
        </Card>

        <DialogFooter>
          <Button
            onClick={handlePurchase}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Ticket className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Ticket className="h-4 w-4 mr-2" />
                Purchase Ticket
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

