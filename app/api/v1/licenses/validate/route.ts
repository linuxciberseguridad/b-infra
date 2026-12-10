import { NextRequest, NextResponse } from 'next/server';
import { evaluateLicenseState } from '@/lib/bwp-domain';
import { INITIAL_LICENSES } from '@/lib/bwp-catalog';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const licenseKey = typeof body.licenseKey === 'string' ? body.licenseKey.trim() : '';
    const action = body.action === 'activate' ? 'activate' : 'validate';

    const record = INITIAL_LICENSES.find(
      (lic) => lic.licenseKey.toLowerCase() === licenseKey.toLowerCase()
    );
    const evaluation = evaluateLicenseState(record, action);

    return NextResponse.json(evaluation, { status: evaluation.valid ? 200 : 422 });
  } catch {
    return NextResponse.json({ error: 'Invalid license validation payload' }, { status: 400 });
  }
}
