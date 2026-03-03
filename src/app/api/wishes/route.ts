import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const wishes = await prisma.wish.findMany({
    orderBy: { createdAt: 'desc' }
  });

  // Format tanggal sesuai yang dipakai di komponen (wish.date)
  const formatted = wishes.map(w => ({
    ...w,
    date: w.createdAt.toISOString().split('T')[0]
  }));

  return NextResponse.json(formatted);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, message } = body;

  if (!name || !message) {
    return NextResponse.json({ error: 'Nama dan pesan wajib diisi' }, { status: 400 });
  }

  const wish = await prisma.wish.create({
    data: { name, message }
  });

  return NextResponse.json({
    id: wish.id,
    name: wish.name,
    message: wish.message,
    createdAt: wish.createdAt.toISOString(),
    date: wish.createdAt.toISOString().split('T')[0] 
  }, { status: 201 });
}