import { NextRequest, NextResponse } from 'next/server'

// Mock data for demonstration - in production, this would connect to a database
const mockStreams = [
  {
    streamId: '1',
    hostId: 'host1',
    title: 'Italian Pasta Masterclass',
    description: 'Learn to make authentic Italian pasta from scratch',
    startTime: new Date().toISOString(),
    endTime: null,
    isLive: true,
    viewerCount: 1247,
    ticketPrice: 5,
    ticketToken: 'ETH',
    createdAt: new Date().toISOString(),
  },
  {
    streamId: '2',
    hostId: 'host2',
    title: 'Sushi Rolling Workshop',
    description: 'Master the art of sushi rolling with fresh ingredients',
    startTime: new Date(Date.now() + 3600000).toISOString(),
    endTime: null,
    isLive: false,
    viewerCount: 0,
    ticketPrice: 8,
    ticketToken: 'ETH',
    createdAt: new Date().toISOString(),
  },
]

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const isLive = searchParams.get('live')
    const hostId = searchParams.get('hostId')

    let filteredStreams = mockStreams

    if (isLive === 'true') {
      filteredStreams = filteredStreams.filter(stream => stream.isLive)
    }

    if (hostId) {
      filteredStreams = filteredStreams.filter(stream => stream.hostId === hostId)
    }

    return NextResponse.json({
      success: true,
      data: filteredStreams,
    })
  } catch (error) {
    console.error('Error fetching streams:', error)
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
      hostId,
      title,
      description,
      ticketPrice,
      ticketToken = 'ETH'
    } = body

    // Validate required fields
    if (!hostId || !title || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create new stream (in production, save to database)
    const newStream = {
      streamId: `stream_${Date.now()}`,
      hostId,
      title,
      description,
      startTime: new Date().toISOString(),
      endTime: null,
      isLive: false,
      viewerCount: 0,
      ticketPrice: ticketPrice || 0,
      ticketToken,
      createdAt: new Date().toISOString(),
    }

    // In production, save to database
    mockStreams.push(newStream)

    return NextResponse.json({
      success: true,
      data: newStream,
    })
  } catch (error) {
    console.error('Error creating stream:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

