// Email utility for SMTP-ready email submission
// Configure with your SMTP provider (e.g., SendGrid, Mailgun, AWS SES)

interface EmailOptions {
    to: string;
    subject: string;
    html: string;
    replyTo?: string;
}

interface ContactFormData {
    name: string;
    organization: string;
    email: string;
    role: string;
    phone?: string;
    message?: string;
}

export async function sendContactEmail(data: ContactFormData): Promise<{ success: boolean; error?: string }> {
    // This is a placeholder implementation
    // Replace with your actual SMTP configuration

    const emailOptions: EmailOptions = {
        to: process.env.CONTACT_EMAIL || 'info@inkluvo.de',
        subject: `New Demo Request from ${data.name} - ${data.organization}`,
        replyTo: data.email,
        html: `
      <h2>New Demo Request</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Organization:</strong> ${data.organization}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Role:</strong> ${data.role}</p>
      ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
      ${data.message ? `<p><strong>Message:</strong></p><p>${data.message}</p>` : ''}
      <hr />
      <p><em>Sent from Inkluvo website contact form</em></p>
    `,
    };

    // Uncomment and configure for actual SMTP sending:
    // 
    // Option 1: Using nodemailer with SMTP
    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST,
    //   port: parseInt(process.env.SMTP_PORT || '587'),
    //   secure: process.env.SMTP_SECURE === 'true',
    //   auth: {
    //     user: process.env.SMTP_USER,
    //     pass: process.env.SMTP_PASSWORD,
    //   },
    // });
    // await transporter.sendMail(emailOptions);
    //
    // Option 2: Using Resend API
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: 'Inkluvo <noreply@inkluvo.de>',
    //   ...emailOptions,
    // });

    // For development/demo purposes, just log the email
    console.log('Email would be sent:', emailOptions);

    return { success: true };
}

export function validateContactData(data: unknown): data is ContactFormData {
    if (!data || typeof data !== 'object') return false;

    const d = data as Record<string, unknown>;

    return (
        typeof d.name === 'string' && d.name.length > 0 &&
        typeof d.organization === 'string' && d.organization.length > 0 &&
        typeof d.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) &&
        typeof d.role === 'string' && d.role.length > 0
    );
}
