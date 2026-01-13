import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface ContactData {
    name: string;
    organization: string;
    email: string;
    role: string;
    phone?: string;
    message?: string;
}

function validateContactData(data: ContactData): boolean {
    if (!data.name || !data.organization || !data.email || !data.role) {
        return false;
    }
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        return false;
    }
    return true;
}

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

        // Save to Firestore
        const contactData = {
            name: body.name,
            organization: body.organization,
            email: body.email,
            role: body.role,
            phone: body.phone || '',
            message: body.message || '',
            createdAt: serverTimestamp(),
            status: 'new', // For tracking: new, contacted, demo_scheduled, closed
        };

        const docRef = await addDoc(collection(db, 'contacts'), contactData);

        console.log('Contact saved with ID:', docRef.id);

        return NextResponse.json(
            { message: 'Thank you for your inquiry. We will get back to you soon.', id: docRef.id },
            { status: 200 }
        );
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'An unexpected error occurred. Please try again later.' },
            { status: 500 }
        );
    }
}
