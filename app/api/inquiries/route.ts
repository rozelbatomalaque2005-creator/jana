import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { createClient } from '@supabase/supabase-js';

const resend = new Resend(process.env.RESEND_API_KEY);

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatPHP(price: number | string | null | undefined): string {
  if (price === null || price === undefined || price === '') return '';
  const numeric = typeof price === 'number' ? price : Number(String(price).replace(/[^0-9.-]+/g, ''));
  if (Number.isNaN(numeric) || numeric <= 0) return String(price);
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    maximumFractionDigits: 0,
  }).format(numeric);
}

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

    // 2. Look up the selected property's image, location, and price from Supabase
    let matchedListing: {
      title?: string;
      location?: string;
      price?: number | string;
      images?: string[];
    } | null = null;

    if (selectedList.length > 0) {
      const { data: listingData } = await supabase
        .from('listings')
        .select('title, location, price, images')
        .in('title', selectedList)
        .limit(1)
        .maybeSingle();

      if (listingData) {
        matchedListing = listingData;
      }
    }

    // Fallback to the latest featured listing photo when it's a general inquiry
    if (!matchedListing) {
      const { data: fallbackListing } = await supabase
        .from('listings')
        .select('title, location, price, images')
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (fallbackListing) {
        matchedListing = fallbackListing;
      }
    }

    const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://janatan.vercel.app').replace(/\/$/, '');
    const rawImage = matchedListing?.images?.[0] || '';
    const propertyImageUrl = rawImage
      ? rawImage.startsWith('http')
        ? rawImage
        : `${siteUrl}${rawImage.startsWith('/') ? '' : '/'}${rawImage}`
      : '';

    const safeTopic = escapeHtml(propertySummary);
    const safeBuyerName = escapeHtml(name.trim());
    const safeContact = escapeHtml(contact.trim());
    const safeMessage = escapeHtml(message.trim()).replace(/\n/g, '<br />');
    const safeMatchedTitle = matchedListing?.title ? escapeHtml(matchedListing.title) : '';
    const safeLocation = matchedListing?.location ? escapeHtml(matchedListing.location) : '';
    const safePrice = formatPHP(matchedListing?.price);
    const safeImageUrl = propertyImageUrl ? escapeHtml(propertyImageUrl) : '';

    const propertyCardHtml = safeImageUrl
      ? `
        <tr>
          <td style="padding: 22px 24px 4px 24px;">
            <div style="border-radius: 14px; overflow: hidden; border: 1px solid #d7e5dd; background-color: #f7faf8;">
              <img
                src="${safeImageUrl}"
                alt="${safeMatchedTitle || safeTopic}"
                width="552"
                style="display: block; width: 100%; max-width: 552px; height: 230px; object-fit: cover; border: 0;"
              />
              ${
                safeMatchedTitle || safeLocation || safePrice
                  ? `
                <div style="padding: 13px 16px; background-color: #f4f8f5; border-top: 1px solid #e1ece5;">
                  ${
                    selectedList.length === 0
                      ? `<div style="font-size: 10px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #0f766e; margin-bottom: 3px;">Featured Portfolio Property</div>`
                      : ''
                  }
                  ${
                    safeMatchedTitle
                      ? `<div style="font-size: 15px; font-weight: 700; color: #0f291c; line-height: 1.35;">${safeMatchedTitle}</div>`
                      : ''
                  }
                  <div style="margin-top: 4px; font-size: 13px; color: #4b5e54;">
                    ${safeLocation ? `<span>${safeLocation}</span>` : ''}
                    ${safeLocation && safePrice ? ` <span style="color: #94a3b8;">&bull;</span> ` : ''}
                    ${safePrice ? `<strong style="color: #0d7a4a; font-weight: 700;">${safePrice}</strong>` : ''}
                  </div>
                </div>
              `
                  : ''
              }
            </div>
          </td>
        </tr>
      `
      : '';

    // 3. Send real-time email notification with Plus Jakarta Sans & Property Preview
    const recipient = process.env.CLIENT_INQUIRY_EMAIL || 'rozelbatomalaque2005@gmail.com';
    const isBuyerEmail = contact.includes('@');

    const { error: emailError } = await resend.emails.send({
      from: 'Jana Tan Portfolio <onboarding@resend.dev>',
      to: [recipient],
      replyTo: isBuyerEmail ? contact.trim() : undefined,
      subject: `🏡 New Buyer Inquiry: ${propertySummary} (${name.trim()})`,
      html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Buyer Inquiry - ${safeTopic}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
    body, table, td, p, h1, h2, div, span {
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif !important;
    }
  </style>
</head>
<body style="margin: 0; padding: 24px 12px; background-color: #f1f5f3; font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #18221d;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #d9e5de; box-shadow: 0 8px 24px rgba(11, 59, 36, 0.06);">
    <!-- Forest-Emerald Header -->
    <tr>
      <td style="background: linear-gradient(135deg, #0b3b24 0%, #0f6b3e 100%); background-color: #14532d; padding: 26px 24px;">
        <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #fcd34d; margin-bottom: 6px;">
          NEW PROPERTY LEAD
        </div>
        <h2 style="margin: 0; font-size: 22px; font-weight: 800; line-height: 1.3; color: #ffffff;">
          ${safeTopic}
        </h2>
      </td>
    </tr>

    <!-- Property Picture & Quick Specs -->
    ${propertyCardHtml}

    <!-- Buyer Details & Message -->
    <tr>
      <td style="padding: 20px 24px 24px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 16px; background-color: #f8fbf9; border: 1px solid #e3ede7; border-radius: 12px;">
          <tr>
            <td style="padding: 14px 16px;">
              <p style="margin: 0 0 8px 0; font-size: 14px; color: #18221d; line-height: 1.5;">
                <span style="color: #5b6e64; font-weight: 600;">Buyer Name:</span>
                <strong style="font-weight: 700; color: #0f291c;"> ${safeBuyerName}</strong>
              </p>
              <p style="margin: 0; font-size: 14px; color: #18221d; line-height: 1.5;">
                <span style="color: #5b6e64; font-weight: 600;">Email / Phone:</span>
                <strong style="font-weight: 700; color: #0d7a4a;"> ${safeContact}</strong>
              </p>
            </td>
          </tr>
        </table>

        <div style="font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: #4b5e54; margin-bottom: 8px;">
          Message
        </div>
        <div style="background-color: #f8faf9; border-left: 4px solid #16a34a; padding: 14px 16px; border-radius: 0 10px 10px 0; font-size: 14px; line-height: 1.65; color: #1f2937;">
          ${safeMessage}
        </div>
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding: 15px 24px; background-color: #f4f8f5; border-top: 1px solid #e2ece6; font-size: 12px; color: #5b6e64; line-height: 1.5;">
        Sent from <strong style="color: #14532d; font-weight: 700;">Jana Tan Portfolio</strong> &bull; Cebu Realty and Brokerage
      </td>
    </tr>
  </table>
</body>
</html>`,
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