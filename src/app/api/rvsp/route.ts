import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const rsvps = await prisma.guest.findMany({
    orderBy: { createdAt: 'desc' }
  });
  return NextResponse.json(rsvps);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, attendance, guestCount, message } = body;

  if (!name) {
    return NextResponse.json({ error: 'Nama wajib diisi' }, { status: 400 });
  }

  const rsvp = await prisma.guest.create({
    data: { name, attendance, guestCount: Number(guestCount), message }
  });

  return NextResponse.json(rsvp, { status: 201 });
}