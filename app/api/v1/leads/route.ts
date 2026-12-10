import { NextRequest, NextResponse } from 'next/server';
import { validateLeadInput, INITIAL_PLANS, formatUsdFromCents } from '@/lib/bwp-domain';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = validateLeadInput(body, INITIAL_PLANS);
    if (!validation.valid) {
      return NextResponse.json(
        { error: 'Validation failed', details: validation.errors },
        { status: 400 }
      );
    }

    const plan = INITIAL_PLANS.find((p) => p.id === body.planId)!;

    return NextResponse.json(
      {
        status: 'registered',
        referenceId: `BWP-LEAD-${Date.now()}`,
        message:
          'Commercial license request registered. BWP Software will contact you with activation and invoicing instructions.',
        plan: {
          code: plan.code,
          priceUsd: formatUsdFromCents(plan.totalPriceCents),
          durationMonths: plan.durationMonths,
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
