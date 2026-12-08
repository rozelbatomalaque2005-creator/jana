import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export async function GET() {
  const { data, error } = await supabase
    .from('agent_feedbacks')
    .select('*')
    .eq('is_visible', true)
    .order('created_at', { ascending: false })
    .limit(12);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ feedbacks: data ?? [] });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const buyerName = String(body.buyerName || '').trim();
    const propertyTitle = body.propertyTitle ? String(body.propertyTitle).trim() : null;
    const interactionType =
      body.interactionType === 'Closed Transaction' ? 'Closed Transaction' : 'Inquiry';
    const rating = Number(body.rating);
    const comment = String(body.comment || '').trim();

    if (buyerName.length < 2) {
      return NextResponse.json({ error: 'Please enter your name.' }, { status: 400 });
    }
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      return NextResponse.json({ error: 'Please select a star rating from 1 to 5.' }, { status: 400 });
    }
    if (comment.length < 5) {
      return NextResponse.json(
        { error: 'Please share a short comment (at least 5 characters).' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('agent_feedbacks')
      .insert([
        {
          buyer_name: buyerName,
          property_title: propertyTitle,
          interaction_type: interactionType,
          rating,
          comment,
          is_visible: true,
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Notify client UI to refresh Client Feedbacks immediately
    return NextResponse.json({ feedback: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}