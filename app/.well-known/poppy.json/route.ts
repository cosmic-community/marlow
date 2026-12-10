import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

// Same origin agent.txt uses, so the CAP endpoint matches the CAP line.
function origin() {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3220').replace(/\/$/, '')
}

export function GET() {
  const base = origin()
  return NextResponse.json(
    {
      protocol_version: '1.0',
      organization: { name: 'Marlow', domain: new URL(base).host },
      agent: {
        protocols: [
          {
            type: 'conciergeprotocol.org/cap',
            endpoint: `${base}/cap/v1`,
            description: 'Stays, bookings, and arrival plans',
          },
        ],
      },
      extensions: {
        'conciergeprotocol.org/cap': [{ version: '1' }],
      },
    },
    { headers: { 'Cache-Control': 'public, max-age=300' } },
  )
}
