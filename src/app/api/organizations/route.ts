import { NextResponse } from 'next/server';
import { ZodError } from 'zod';
import { createOrganization, listOrganizations } from '@/lib/organizations';
export async function GET() {
  try { return NextResponse.json({ data: await listOrganizations() }); }
  catch (error) { console.error(error); return NextResponse.json({ error: 'Database unavailable' }, { status: 503 }); }
}
export async function POST(request: Request) {
  try {
    const organization = await createOrganization(await request.json());
    return NextResponse.json({ data: organization }, { status: 201 });
  } catch (error) {
    if (error instanceof ZodError) return NextResponse.json({ error: 'Invalid organization', details: error.issues }, { status: 400 });
    console.error(error); return NextResponse.json({ error: 'Unable to create organization' }, { status: 503 });
  }
}
