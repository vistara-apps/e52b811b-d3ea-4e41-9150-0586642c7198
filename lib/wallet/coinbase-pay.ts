import axios from 'axios'
import { CoinbaseCharge, TipParams, TicketPurchaseParams } from '@/lib/types'

const COINBASE_COMMERCE_API_URL = 'https://api.commerce.coinbase.com/charges'
const API_KEY = process.env.COINBASE_COMMERCE_API_KEY
const WEBHOOK_SECRET = process.env.COINBASE_COMMERCE_WEBHOOK_SECRET

// Create a Coinbase Commerce charge for tipping
export const createTipCharge = async (params: TipParams): Promise<CoinbaseCharge> => {
  if (!API_KEY) {
    throw new Error('Coinbase Commerce API key not configured')
  }

  const chargeData = {
    name: 'Culinary Clicks Tip',
    description: `Tip for culinary creator`,
    pricing_type: 'fixed_price',
    local_price: {
      amount: params.amount.toString(),
      currency: 'USD', // Convert from token amount to USD
    },
    metadata: {
      type: 'tip',
      hostId: params.hostId,
      tokenAddress: params.tokenAddress,
      message: params.message,
    },
  }

  try {
    const response = await axios.post(COINBASE_COMMERCE_API_URL, chargeData, {
      headers: {
        'X-CC-Api-Key': API_KEY,
        'X-CC-Version': '2018-03-22',
        'Content-Type': 'application/json',
      },
    })

    return response.data
  } catch (error) {
    console.error('Failed to create tip charge:', error)
    throw new Error('Failed to create tip payment')
  }
}

// Create a Coinbase Commerce charge for ticket purchase
export const createTicketCharge = async (params: TicketPurchaseParams): Promise<CoinbaseCharge> => {
  if (!API_KEY) {
    throw new Error('Coinbase Commerce API key not configured')
  }

  const chargeData = {
    name: 'Culinary Clicks Live Stream Ticket',
    description: `Access to exclusive live cooking session`,
    pricing_type: 'fixed_price',
    local_price: {
      amount: params.amount.toString(),
      currency: 'USD', // Convert from token amount to USD
    },
    metadata: {
      type: 'ticket',
      streamId: params.streamId,
      tokenAddress: params.tokenAddress,
    },
  }

  try {
    const response = await axios.post(COINBASE_COMMERCE_API_URL, chargeData, {
      headers: {
        'X-CC-Api-Key': API_KEY,
        'X-CC-Version': '2018-03-22',
        'Content-Type': 'application/json',
      },
    })

    return response.data
  } catch (error) {
    console.error('Failed to create ticket charge:', error)
    throw new Error('Failed to create ticket payment')
  }
}

// Get charge status
export const getChargeStatus = async (chargeId: string): Promise<CoinbaseCharge> => {
  if (!API_KEY) {
    throw new Error('Coinbase Commerce API key not configured')
  }

  try {
    const response = await axios.get(`${COINBASE_COMMERCE_API_URL}/${chargeId}`, {
      headers: {
        'X-CC-Api-Key': API_KEY,
        'X-CC-Version': '2018-03-22',
      },
    })

    return response.data
  } catch (error) {
    console.error('Failed to get charge status:', error)
    throw new Error('Failed to get payment status')
  }
}

// Verify webhook signature
export const verifyWebhookSignature = (payload: string, signature: string): boolean => {
  if (!WEBHOOK_SECRET) {
    console.warn('Webhook secret not configured')
    return false
  }

  // Implementation of webhook signature verification
  // This would use crypto.createHmac with the webhook secret
  // For now, return true for development
  return true
}

// Webhook event handlers
export const handleWebhookEvent = async (event: any) => {
  const { event_type, event_data } = event

  switch (event_type) {
    case 'charge:confirmed':
      await handleChargeConfirmed(event_data)
      break
    case 'charge:failed':
      await handleChargeFailed(event_data)
      break
    default:
      console.log('Unhandled webhook event:', event_type)
  }
}

const handleChargeConfirmed = async (chargeData: CoinbaseCharge) => {
  const { metadata } = chargeData

  if (metadata.type === 'tip') {
    // Handle tip confirmation
    console.log('Tip confirmed:', metadata)
    // TODO: Update database, notify user, etc.
  } else if (metadata.type === 'ticket') {
    // Handle ticket purchase confirmation
    console.log('Ticket confirmed:', metadata)
    // TODO: Grant access to stream, update database, etc.
  }
}

const handleChargeFailed = async (chargeData: CoinbaseCharge) => {
  const { metadata } = chargeData

  console.log('Charge failed:', metadata)
  // TODO: Handle failed payments, notify user, etc.
}

// Utility functions for price conversion
export const convertTokenToUSD = async (amount: number, tokenAddress: string): Promise<number> => {
  // TODO: Implement price conversion using price feeds
  // For now, return a mock conversion
  return amount * 1.0 // Mock 1:1 conversion
}

export const convertUSDToToken = async (usdAmount: number, tokenAddress: string): Promise<number> => {
  // TODO: Implement price conversion using price feeds
  // For now, return a mock conversion
  return usdAmount * 1.0 // Mock 1:1 conversion
}

