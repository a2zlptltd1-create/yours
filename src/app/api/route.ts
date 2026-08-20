import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello, world!" });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (body.type === 'newsletter') {
    if (!body.email || typeof body.email !== 'string') {
      return NextResponse.json({ error: 'A valid email is required.' }, { status: 400 });
    }
    return NextResponse.json({ message: 'Subscription received.' });
  }

  if (body.type === 'contact') {
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }
    return NextResponse.json({ message: 'Message received.' });
  }

  if (body.type === 'order') {
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: 'Your cart is empty.' }, { status: 400 });
    }
    return NextResponse.json({ message: 'Order received.' });
  }

  return NextResponse.json({ error: 'Unsupported request.' }, { status: 400 });
}