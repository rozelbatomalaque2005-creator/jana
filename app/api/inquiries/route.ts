import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';

const resend = new Resend(process.env.RESEND_API_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, contact, properties, message } = body;

    if (!name || !contact || !message) {
      return NextResponse.json(
        { error: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    const selectedList: string[] = Array.isArray(properties) ? properties : [];
    const propertySummary =
      selectedList.length > 0 ? selectedList.join(', ') : 'General Property Inquiry';

    // 1. Save lead to Supabase so no inquiry is ever lost
    const { error: dbError } = await supabase.from('inquiries').insert({
      property_title: propertySummary,
      buyer_name: name.trim(),
      buyer_contact: contact.trim(),
      message: message.trim(),
    });

    if (dbError) {
      console.error('Supabase insert error:', dbError);
    }

    // 2. Send real-time email notification
    const recipient = process.env.CLIENT_INQUIRY_EMAIL || 'rozelbatomalaque2005@gmail.com';
    const isBuyerEmail = contact.includes('@');

    const { error: emailError } = await resend.emails.send({
      from: 'Jana Tan Portfolio <onboarding@resend.dev>',
      to: [recipient],
      replyTo: isBuyerEmail ? contact.trim() : undefined,
      subject: `🏡 New Buyer Inquiry: ${propertySummary} (${name.trim()})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
          <div style="background: #14532d; color: #ffffff; padding: 20px 24px;">
            <p style="margin: 0; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; color: #a7f3d0;">New Property Lead</p>
            <h2 style="margin: 6px 0 0; font-size: 20px;">${propertySummary}</h2>
          </div>
          <div style="padding: 24px; color: #1f2937;">
            <p style="margin: 0 0 12px;"><strong>Buyer Name:</strong> ${name.trim()}</p>
            <p style="margin: 0 0 12px;"><strong>Email / Phone:</strong> ${contact.trim()}</p>
            <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
            <div style="background: #f9fafb; border-left: 4px solid #16a34a; padding: 12px 16px; border-radius: 6px; white-space: pre-line;">
              ${message.trim()}
            </div>
          </div>
        </div>
      `,
    });

    if (emailError) {
      return NextResponse.json({ error: emailError.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Inquiry API error:', err);
    return NextResponse.json({ error: 'Failed to send inquiry.' }, { status: 500 });
  }
}