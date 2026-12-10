import { NextResponse } from 'next/server';
import { INITIAL_PLANS, formatUsdFromCents } from '@/lib/bwp-domain';

export async function GET() {
  const formatted = INITIAL_PLANS.map((plan) => ({
    ...plan,
    formattedPriceUsd: formatUsdFromCents(plan.totalPriceCents),
  }));
  return NextResponse.json({
    product: 'BWP InfraDesign Studio',
    vendor: 'BWP Software',
    currency: 'USD',
    plans: formatted,
  });
}
