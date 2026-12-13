export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'canceled' | 'inactive';

export interface Business {
    id: string;
    user_id: string;
    business_name: string;
    google_place_id: string;
    subscription_status?: SubscriptionStatus;
    lemon_squeezy_customer_id?: string;
    lemon_squeezy_subscription_id?: string;
    variant_id?: string;
    current_period_end?: string;
    created_at?: string;
}


export interface Business {
    id: string;
    user_id: string;
    business_name: string;
    google_place_id: string;
    created_at?: string;
}

export interface Customer {
    id: string;
    business_id: string;
    name: string;
    email: string;
    created_at?: string;
}

export type ReviewStatus = 'pending' | 'sent' | 'failed';

export interface ReviewRequest {
    id: string;
    business_id: string;
    customer_id: string;
    status: ReviewStatus;
    sent_at?: string;
    created_at?: string;
}

export interface SendReviewPayload {
    customerName: string;
    customerEmail: string;
    businessId: string;
}