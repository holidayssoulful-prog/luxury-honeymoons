"use server";

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY || 're_123456789'); // Fallback prevents crash if env missing

export async function submitInquiry(formData: FormData) {
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const vision = formData.get("vision") as string;

    console.log("Processing inquiry for:", email);

    try {
        // In a real scenario with a valid key, this sends the email
        if (process.env.RESEND_API_KEY) {
            await resend.emails.send({
                from: 'Concierge <onboarding@resend.dev>', // Default Resend testing domain
                to: 'delivered@resend.dev', // Default Resend testing email
                subject: `New Inquiry from ${firstName} ${lastName}`,
                html: `
          <h1>New Application for Access</h1>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Vision:</strong></p>
          <blockquote style="background: #f9f9f9; padding: 10px; font-style: italic;">${vision}</blockquote>
        `
            });
            console.log("Email sent via Resend");
        } else {
            console.log("RESEND_API_KEY missing. Simulating success.");
            // Simulate network delay for realism
            await new Promise((resolve) => setTimeout(resolve, 2000));
            console.log("Mock Email Sent For:", email);
        }

        return { success: true };
    } catch (error) {
        console.error("Failed to send email:", error);
        return { success: false, error: "Failed to send application" };
    }
}
