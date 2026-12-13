import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { sendReviewEmail } from '@/lib/resend';
import { getGoogleReviewUrl } from '@/lib/google';

export async function POST(request: Request) {
    try {
        const { customerName, customerEmail, businessId } = await request.json();

        if (!customerName || !customerEmail || !businessId) {
            return NextResponse.json(
                { error: 'Missing required fields: customerName, customerEmail, businessId' },
                { status: 400 }
            );
        }

        // 1. Fetch business details from Supabase
        const { data: business, error: businessError } = await supabase
            .from('businesses')
            .select('business_name, google_place_id')
            .eq('id', businessId)
            .single();

        if (businessError || !business) {
            return NextResponse.json({ error: 'Business record not found' }, { status: 404 });
        }

        // 2. Insert customer record
        const { data: customer, error: customerError } = await supabase
            .from('customers')
            .insert({
                business_id: businessId,
                name: customerName,
                email: customerEmail,
            })
            .select()
            .single();

        if (customerError) {
            return NextResponse.json({ error: 'Failed to record customer' }, { status: 500 });
        }

        // 3. Generate direct Google Review URL
        const reviewUrl = getGoogleReviewUrl(business.google_place_id);

        // 4. Send the review request email via Resend
        const emailResult = await sendReviewEmail({
            to: customerEmail,
            customerName,
            businessName: business.business_name,
            reviewUrl,
        });

        if (emailResult.error) {
            return NextResponse.json({ error: emailResult.error.message }, { status: 500 });
        }

        // 5. Log the review request status
        await supabase.from('review_requests').insert({
            business_id: businessId,
            customer_id: customer.id,
            status: 'sent',
            sent_at: new Date().toISOString(),
        });

        return NextResponse.json({ success: true, message: 'Review request dispatched successfully' });
    } catch (error) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}