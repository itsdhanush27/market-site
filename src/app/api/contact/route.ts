import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail, validateContactData } from '@/lib/email';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate the incoming data
        if (!validateContactData(body)) {
            return NextResponse.json(
                { error: 'Invalid form data. Please fill in all required fields.' },
                { status: 400 }
            );
        }

        // Send the email
        const result = await sendContactEmail(body);

        if (result.success) {
            return NextResponse.json(
                { message: 'Thank you for your inquiry. We will get back to you soon.' },
                { status: 200 }
            );
        } else {
            return NextResponse.json(
                { error: result.error || 'Failed to send email. Please try again.' },
                { status: 500 }
            );
        }
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'An unexpected error occurred. Please try again later.' },
            { status: 500 }
        );
    }
}
