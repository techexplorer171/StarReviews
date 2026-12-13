import { Resend } from 'resend';

export const resend = new Resend(process.env.RESEND_API_KEY);

interface SendReviewEmailParams {
    to: string;
    customerName: string;
    businessName: string;
    reviewUrl: string;
}

export async function sendReviewEmail({
                                          to,
                                          customerName,
                                          businessName,
                                          reviewUrl,
                                      }: SendReviewEmailParams) {
    return await resend.emails.send({
        from: 'StarReviews <onboarding@resend.dev>',
        to,
        subject: `How was your experience with ${businessName}?`,
        html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2>Hi ${customerName},</h2>
        <p>Thank you for choosing <strong>${businessName}</strong>!</p>
        <p>Would you mind taking 30 seconds to leave us an honest review on Google? Your feedback helps us improve and helps others find us.</p>
        <div style="margin: 30px 0;">
          <a href="${reviewUrl}" style="background-color: #2563eb; color: #ffffff; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
            ★ Leave a Google Review
          </a>
        </div>
        <p style="color: #6b7280; font-size: 14px;">If you have any direct issues, reply to this email so we can make it right!</p>
      </div>
    `,
    });
}