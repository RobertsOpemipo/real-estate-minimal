"use server";

import { Resend } from "resend";
import { z } from "zod";
import { headers } from "next/headers";

const resend = new Resend(process.env.RESEND_API_KEY);

const InquirySchema = z.object({
  residence: z.string().min(1, "Please select an estate of interest"),
  name: z.string().trim().min(2, "Name must contain at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  phone: z.string().trim().optional(),
  message: z.string().trim().max(1000, "Message cannot exceed 1000 characters").optional(),
  honeypot: z.string().max(0, "Bot detected"), 
});

export type ActionState = {
  success: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};
export async function checkRateLimit() {
  const headerList = await headers();
  const forwardedFor = headerList.get("x-forwarded-for");
  const ip = forwardedFor ? forwardedFor.split(",")[0] : "127.0.0.1";
  
  
  return { allowed: true, ip };
};
export async function submitInquiryAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawData = {
    residence: formData.get("residence"),
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    message: formData.get("message") || undefined,
    honeypot: formData.get("company_verification") || "", 
  };

  const validation = InquirySchema.safeParse(rawData);

  if (!validation.success) {
    return {
      success: false,
      fieldErrors: validation.error.flatten().fieldErrors,
      message: "Please correct the highlighted fields.",
    };
  }

  const { residence, name, email, phone, message } = validation.data;

  try {
    const recipient = process.env.INQUIRY_RECIPIENT_EMAIL || "concierge@aethelgard.com";

    // 1. Email to the Private Broker Desk
    await resend.emails.send({
      from: "Aethelgard Advisory <onboarding@resend.dev>",
      to: [recipient],
      replyTo: email,
      subject: `[Confidential Inquiry] ${residence} — ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F7F6F2; padding: 40px; color: #222326;">
          <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D8D3CA; border-radius: 12px; padding: 32px;">
            <p style="text-transform: uppercase; letter-spacing: 0.25em; font-size: 10px; color: #6E6D6B; margin: 0 0 16px 0;">Aethelgard Private Advisory</p>
            <h2 style="font-size: 24px; font-weight: 500; margin: 0 0 24px 0; color: #222326;">New Viewing Request</h2>
            
            <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 24px;">
              <tr style="border-bottom: 1px solid #EFECE6;">
                <td style="padding: 10px 0; color: #6E6D6B; width: 35%;">Estate</td>
                <td style="padding: 10px 0; font-weight: 600; color: #222326;">${residence}</td>
              </tr>
              <tr style="border-bottom: 1px solid #EFECE6;">
                <td style="padding: 10px 0; color: #6E6D6B;">Client Name</td>
                <td style="padding: 10px 0; color: #222326;">${name}</td>
              </tr>
              <tr style="border-bottom: 1px solid #EFECE6;">
                <td style="padding: 10px 0; color: #6E6D6B;">Email</td>
                <td style="padding: 10px 0; color: #222326;"><a href="mailto:${email}" style="color: #222326;">${email}</a></td>
              </tr>
              <tr style="border-bottom: 1px solid #EFECE6;">
                <td style="padding: 10px 0; color: #6E6D6B;">Phone</td>
                <td style="padding: 10px 0; color: #222326;">${phone || "Not provided"}</td>
              </tr>
            </table>

            <div style="margin-top: 20px;">
              <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.15em; color: #6E6D6B; margin-bottom: 6px;">Client Specification / Notes:</p>
              <div style="background-color: #F7F6F2; padding: 16px; border-radius: 8px; font-size: 14px; line-height: 1.6; color: #222326;">
                ${message ? message.replace(/\n/g, "<br/>") : "No special notes provided."}
              </div>
            </div>
          </div>
        </div>
      `,
    });

    // 2. Automated Confirmation Receipt to the Prospective Buyer
    await resend.emails.send({
      from: "Aethelgard Advisory <onboarding@resend.dev>",
      to: [email],
      subject: `Confidential Dossier Receipt: ${residence}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F7F6F2; padding: 40px; color: #222326;">
          <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D8D3CA; border-radius: 12px; padding: 32px;">
            <p style="text-transform: uppercase; letter-spacing: 0.25em; font-size: 10px; color: #6E6D6B; margin: 0 0 16px 0;">Aethelgard Architecture & Estates</p>
            <h2 style="font-size: 22px; font-weight: 500; margin: 0 0 16px 0; color: #222326;">Your Inquiry Has Been Registered</h2>
            <p style="font-size: 14px; line-height: 1.7; color: #6E6D6B; margin-bottom: 24px;">
              Dear ${name},<br/><br/>
              Thank you for initiating inquiry regarding <strong>${residence}</strong>. All requests remain subject to client discretion and non-disclosure standards.
            </p>
            <p style="font-size: 14px; line-height: 1.7; color: #6E6D6B; margin-bottom: 24px;">
              An architectural director will review your schedule and reach out within 4 business hours to arrange private credentials and ground transit.
            </p>
            <div style="border-top: 1px solid #EFECE6; padding-top: 16px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; color: #6E6D6B;">
              Stockholm &bull; London &bull; Archipelago Desk
            </div>
          </div>
        </div>
      `,
    });

    return { success: true };
  } catch (error) {
    console.error("Resend API Error:", error);
    return {
      success: false,
      message: "An unexpected error occurred while transmitting your inquiry. Please try again or call our direct line.",
    };
  }
}