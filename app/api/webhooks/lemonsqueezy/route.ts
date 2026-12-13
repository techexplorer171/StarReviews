import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
    try {
        const rawBody = await request.text();
        const signature = request.headers.get('x-signature');
        const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET;

        if (!secret) {
            return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
        }

        if (!signature) {
            return NextResponse.json({ error: 'Missing x-signature header' }, { status: 400 });
        }

        const hmac = crypto.createHmac('sha256', secret);
        const digest = Buffer.from(hmac.update(rawBody).digest('hex'), 'utf8');
        const signatureBuffer = Buffer.from(signature, 'utf8');

        if (digest.length !== signatureBuffer.length || !crypto.timingSafeEqual(digest, signatureBuffer)) {
            return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
        }

        const payload = JSON.parse(rawBody);
        const eventName = payload.meta.event_name;
        const customData = payload.meta.custom_data; // Passed during checkout initialization
        const attributes = payload.data.attributes;

        const businessId = customData?.business_id;

        if (!businessId) {
            return NextResponse.json({ success: true, message: 'No business_id attached' });
        }

        switch (eventName) {
            case 'subscription_created':
            case 'subscription_updated': {
                const subscriptionStatus = attributes.status; // 'active', 'trialing', 'past_due', 'canceled'
                const lemonSqueezyCustomerId = String(attributes.customer_id);
                const lemonSqueezySubscriptionId = String(payload.data.id);
                const variantId = String(attributes.variant_id);
                const currentPeriodEnd = attributes.renews_at || attributes.ends_at;

                await supabase
                    .from('businesses')
                    .update({
                        subscription_status: subscriptionStatus,
                        lemon_squeezy_customer_id: lemonSqueezyCustomerId,
                        lemon_squeezy_subscription_id: lemonSqueezySubscriptionId,
                        variant_id: variantId,
                        current_period_end: currentPeriodEnd,
                    })
                    .eq('id', businessId);

                break;
            }

            case 'subscription_cancelled':
            case 'subscription_expired': {
                await supabase
                    .from('businesses')
                    .update({
                        subscription_status: 'canceled',
                    })
                    .eq('id', businessId);

                break;
            }

            default:
                console.log(`Unhandled Lemon Squeezy event: ${eventName}`);
        }

        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        console.error('Lemon Squeezy Webhook Error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}