import { NextResponse } from 'next/server';
import { getBookings, addBooking, deleteBooking } from '@/lib/storage';

export async function DELETE(req: Request) {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (id) {
        deleteBooking(id);
        return NextResponse.json({ success: true });
    }
    return NextResponse.json({ error: 'Missing id' }, { status: 400 });
}

export async function GET() {
    const bookings = getBookings();
    // Sort by date/time desc
    bookings.sort((a, b) => new Date(b.date + 'T' + b.time).getTime() - new Date(a.date + 'T' + a.time).getTime());
    return NextResponse.json(bookings);
}

export async function POST(req: Request) {
    try {
        const body = await req.json();
        // Basic validation
        if (!body.serviceId || !body.date || !body.time || !body.name || !body.email) {
            return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
        }

        const booking = addBooking(body);
        return NextResponse.json(booking);
    } catch (e) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
