import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
    const body = await req.json();
    const { username, password } = body;

    // Hardcoded credentials for MVP
    if (username === 'admin' && password === 'admin') {
        // Set cookie
        (await cookies()).set('admin_token', 'valid_token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 60 * 60 * 24, // 1 day
            path: '/',
        });
        return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
}
