import { NextResponse } from 'next/server';
import { SOFTWARE_RELEASES } from '@/lib/bwp-catalog';

export async function GET() {
  return NextResponse.json({
    product: 'BWP InfraDesign Studio',
    platform: 'Windows 64-bit (x64)',
    releases: SOFTWARE_RELEASES,
  });
}
