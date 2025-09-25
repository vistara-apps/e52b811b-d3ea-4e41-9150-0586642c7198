'use client'

import { useState } from 'react'
import { useAccount } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Heart, Coins } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { createTipCharge } from '@/lib/wallet/coinbase-pay'
import { SUPPORTED_TOKENS } from '@/lib/wallet/base'
import { TipParams } from '@/lib/types'

interface TipButtonProps {
  hostId: string
  hostName: string
  variant?: 'default' | 'outline' | 'secondary'
  size?: 'default' | 'sm' | 'lg'
  className?: string
}

export function TipButton({
  hostId,
  hostName,
  variant = 'default',
  size = 'default',
  className
}: TipButtonProps) {
  const { isConnected } = useAccount()
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [amount, setAmount] = useState('')
  const [selectedToken, setSelectedToken] = useState('ETH')
  const [message, setMessage] = useState('')

  const handleTip = async () => {
    if (!isConnected) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount')
      return
    }

    setIsLoading(true)
    try {
      const token = Object.values(SUPPORTED_TOKENS).find(t => t.symbol === selectedToken)
      if (!token) {
        throw new Error('Invalid token selected')
      }

      const tipParams: TipParams = {
        hostId: hostId as any, // Type assertion for demo
        amount: parseFloat(amount),
        tokenAddress: token.address,
        message: message || undefined,
      }

      const charge = await createTipCharge(tipParams)

      // Redirect to Coinbase Commerce checkout
      window.open(charge.hosted_url, '_blank')

      toast.success('Tip payment initiated! Complete the payment in the new window.')

      // Reset form
      setAmount('')
      setMessage('')
      setIsOpen(false)
    } catch (error) {
      console.error('Failed to create tip:', error)
      toast.error('Failed to create tip payment')
    } finally {
      setIsLoading(false)
    }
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
          <Heart className="h-4 w-4 mr-2" />
          Tip {hostName}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Send a Tip</DialogTitle>
          <DialogDescription>
            Support {hostName} with a crypto tip. Your appreciation helps creators continue sharing amazing culinary content!
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="amount" className="text-right">
              Amount
            </Label>
            <div className="col-span-3 flex gap-2">
              <Input
                id="amount"
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="flex-1"
              />
              <Select value={selectedToken} onValueChange={setSelectedToken}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.values(SUPPORTED_TOKENS).map((token) => (
                    <SelectItem key={token.symbol} value={token.symbol}>
                      {token.symbol}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-4 items-start gap-4">
            <Label htmlFor="message" className="text-right pt-2">
              Message
            </Label>
            <Textarea
              id="message"
              placeholder="Leave an encouraging message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="col-span-3"
              rows={3}
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            onClick={handleTip}
            disabled={isLoading || !amount}
            className="w-full"
          >
            {isLoading ? (
              <>
                <Coins className="h-4 w-4 mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Heart className="h-4 w-4 mr-2" />
                Send Tip
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

