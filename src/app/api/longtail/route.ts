import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const addr = req.nextUrl.searchParams.get('address') || 'So11111111111111111111111111111111111111112';
  const apiKey = process.env.COINGECKO_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: 'COINGECKO_API_KEY nao configurada' }, { status: 500 });
  }
  const url = `https://pro-api.coingecko.com/api/v3/onchain/networks/solana/tokens/${encodeURIComponent(addr)}`;
  const res = await fetch(url, { headers: { 'x-cg-pro-api-key': apiKey } });
  const data = await res.json();
  return NextResponse.json({
    attribution: 'Data by CoinGecko API',
    address: addr,
    verified_source: url,
    audit: data?.data ?? null,
  });
}
