import { NextResponse } from 'next/server';
import { merge } from 'lodash';

const baseAccount = { tier: 'Standard', region: 'NA-East', features: { sso: false } };

export async function POST(req: Request) {
  const overrides = await req.json();
  const account = merge({}, baseAccount, overrides);
  return NextResponse.json(account);
}
