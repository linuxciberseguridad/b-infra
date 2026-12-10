import { NextRequest, NextResponse } from 'next/server';
import { validateSupportTicketInput } from '@/lib/bwp-domain';
import { INITIAL_TICKETS } from '@/lib/bwp-catalog';

export async function GET() {
  return NextResponse.json({ tickets: INITIAL_TICKETS });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = validateSupportTicketInput(body);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Invalid support ticket parameters', details: validation.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        status: 'created',
        ticketCode: `BWP-SUP-2026-${Math.floor(100 + Math.random() * 899)}`,
        createdAt: new Date().toISOString(),
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
}
