import { NextResponse } from 'next/server';
import { getCommonBackendBaseUrl } from '@/lib/leadStore';

export async function GET() {
  const backendUrl = getCommonBackendBaseUrl();

  return NextResponse.json(
    {
      status: 'ok',
      service: 'learnifyops-dba-landing',
      databaseConfigured: Boolean(backendUrl),
      backendUrl,
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
