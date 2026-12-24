import { privateApiDenial } from "@/lib/private-api-auth";
import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = (process.env.SIMULATOR_URL || process.env.NEXT_PUBLIC_SIMULATOR_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '');

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const denied = privateApiDenial(request, true);
  if (denied) return denied;
  try {
    const { path: segments } = await params;
    if (segments.some(segment => !segment || segment === "." || segment === ".." || segment.includes("/") || segment.includes("\\"))) {
      return NextResponse.json({ error: "Invalid simulator path." }, { status: 400 });
    }
    const path = segments.map(encodeURIComponent).join('/');
    const url = `${BACKEND_URL}/${path}`;
    
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Backend request failed' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch from backend' },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const denied = privateApiDenial(request, true);
  if (denied) return denied;
  try {
    const { path: segments } = await params;
    if (segments.some(segment => !segment || segment === "." || segment === ".." || segment.includes("/") || segment.includes("\\"))) {
      return NextResponse.json({ error: "Invalid simulator path." }, { status: 400 });
    }
    const path = segments.map(encodeURIComponent).join('/');
    const url = `${BACKEND_URL}/${path}`;
    const body = await request.json();
    
    const response = await fetch(url, {
      method: 'POST',
      redirect: 'error',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Backend request failed' },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch from backend' },
      { status: 500 }
    );
  }
}
