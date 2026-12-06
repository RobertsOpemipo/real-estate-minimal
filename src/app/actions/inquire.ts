"use server";

import { Resend } from "resend";
import { z } from "zod";
import { headers } from "next/headers";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { RESIDENCE_OPTIONS } from "@/lib/listings";

const InquirySchema = z.object({
  residence: z.enum(RESIDENCE_OPTIONS as unknown as [string, ...string[]], {
    error: "Please select an estate of interest",
  }),
  name: z
    .string()
    .trim()
    .min(2, "Name must contain at least 2 characters")
    .max(120, "Name is too long"),
  email: z.email("Invalid email address").max(254),
  phone: z.string().trim().max(40, "Phone number is too long").optional(),
  message: z.string().trim().max(1000, "Message cannot exceed 1000 characters").optional(),
  honeypot: z.string().max(0, "Bot detected"),
});

/**
 * Inquiry delivery is switched off by default: the form validates input and shows a
 * confirmation, but nothing is emailed or stored. Set INQUIRY_DELIVERY_ENABLED=true
 * (plus the Resend variables below) to send inquiries by email.
 */
const DELIVERY_ENABLED = process.env.INQUIRY_DELIVERY_ENABLED === "true";

export type ActionState = {
  success: boolean;
  /** False when the form ran in preview mode and nothing was sent. */
  delivered?: boolean;
  message?: string;
  fieldErrors?: Partial<Record<string, string[]>>;
  /** Submitted values, echoed back so the form can be refilled after an error. */
  values?: Partial<Record<"residence" | "name" | "email" | "phone" | "message", string>>;
};

/** Escape user input before placing it inside an HTML email. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip line breaks so input can't add lines to an email subject. */
function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ");
}

// Rate limiting is enabled when Upstash Redis credentials are present
// (UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN, e.g. via the Vercel Marketplace).
const ratelimit =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Ratelimit({
        redis: Redis.fromEnv(),
        limiter: Ratelimit.slidingWindow(3, "10 m"),
        prefix: "ratelimit:inquiry",
      })
    : null;

let warnedNoRateLimit = false;

async function checkRateLimit(): Promise<boolean> {
  if (!ratelimit) {
    if (DELIVERY_ENABLED && process.env.NODE_ENV === "production" && !warnedNoRateLimit) {
      console.warn("Inquiry rate limiting is disabled: Upstash Redis is not configured.");
      warnedNoRateLimit = true;
    }
    return true;
  }

  const headerList = await headers();
  const ip =
    headerList.get("x-real-ip") ??
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "anonymous";

  const { success } = await ratelimit.limit(ip);
  return success;
}

export async function submitInquiryAction(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  const rawData = {
    residence: formData.get("residence") ?? "",
    name: formData.get("name") ?? "",
    email: formData.get("email") ?? "",
    phone: formData.get("phone") || undefined,
    message: formData.get("message") || undefined,
    honeypot: formData.get("company_verification") ?? "",
  };

  const values = {
    residence: String(rawData.residence),
    name: String(rawData.name),
    email: String(rawData.email),
    phone: String(rawData.phone ?? ""),
    message: String(rawData.message ?? ""),
  };

  const validation = InquirySchema.safeParse(rawData);

  if (!validation.success) {
    const { fieldErrors } = z.flattenError(validation.error);
    // A filled honeypot means a bot: pretend it worked and send nothing.
    if (fieldErrors.honeypot) return { success: true };
    return {
      success: false,
      fieldErrors,
      values,
      message: "Please correct the highlighted fields.",
    };
  }

  if (!DELIVERY_ENABLED) {
    return { success: true, delivered: false };
  }

  if (!(await checkRateLimit())) {
    return {
      success: false,
      values,
      message: "Too many requests. Please wait a few minutes before trying again.",
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const recipient = process.env.INQUIRY_RECIPIENT_EMAIL;

  if (!apiKey || !from || !recipient) {
    console.error(
      "Inquiry email is not configured: set RESEND_API_KEY, RESEND_FROM_EMAIL and INQUIRY_RECIPIENT_EMAIL."
    );
    return {
      success: false,
      values,
      message: "Inquiries are temporarily unavailable. Please call our direct line.",
    };
  }

  const resend = new Resend(apiKey);

  // Resend reports most failures in `error`, but network failures can still throw.
  const send = async (payload: Parameters<typeof resend.emails.send>[0]) => {
    try {
      return await resend.emails.send(payload);
    } catch (error) {
      return { data: null, error };
    }
  };
  const data = validation.data;

  const residence = escapeHtml(data.residence);
  const name = escapeHtml(data.name);
  const email = escapeHtml(data.email);
  const phone = data.phone ? escapeHtml(data.phone) : "Not provided";
  const message = data.message
    ? escapeHtml(data.message).replace(/\n/g, "<br/>")
    : "No special notes provided.";

  // 1. Email to the broker desk. If this fails, the inquiry is lost, so report an error.
  const brokerResult = await send({
    from,
    to: [recipient],
    replyTo: data.email,
    subject: singleLine(`[Confidential Inquiry] ${data.residence} — ${data.name}`),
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
              <td style="padding: 10px 0; color: #222326;">${phone}</td>
            </tr>
          </table>

          <div style="margin-top: 20px;">
            <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.15em; color: #6E6D6B; margin-bottom: 6px;">Client Specification / Notes:</p>
            <div style="background-color: #F7F6F2; padding: 16px; border-radius: 8px; font-size: 14px; line-height: 1.6; color: #222326;">
              ${message}
            </div>
          </div>
        </div>
      </div>
    `,
  });

  if (brokerResult.error) {
    console.error("Resend error (broker email):", brokerResult.error);
    return {
      success: false,
      values,
      message:
        "An unexpected error occurred while transmitting your inquiry. Please try again or call our direct line.",
    };
  }

  // 2. Confirmation receipt to the client. The inquiry already reached the desk,
  //    so a failure here is logged but doesn't fail the request.
  const receiptResult = await send({
    from,
    to: [data.email],
    subject: singleLine(`Confidential Dossier Receipt: ${data.residence}`),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #F7F6F2; padding: 40px; color: #222326;">
        <div style="max-width: 600px; margin: 0 auto; background: #FFFFFF; border: 1px solid #D8D3CA; border-radius: 12px; padding: 32px;">
          <p style="text-transform: uppercase; letter-spacing: 0.25em; font-size: 10px; color: #6E6D6B; margin: 0 0 16px 0;">Aethelgard Architecture & Estates</p>
          <h2 style="font-size: 22px; font-weight: 500; margin: 0 0 16px 0; color: #222326;">Your Inquiry Has Been Registered</h2>
          <p style="font-size: 14px; line-height: 1.7; color: #6E6D6B; margin-bottom: 24px;">
            Dear ${name},<br/><br/>
            Thank you for your inquiry regarding <strong>${residence}</strong>. All requests remain subject to client discretion and non-disclosure standards.
          </p>
          <p style="font-size: 14px; line-height: 1.7; color: #6E6D6B; margin-bottom: 24px;">
            An architectural director will review your request and reach out within 4 business hours to arrange your private viewing.
          </p>
          <div style="border-top: 1px solid #EFECE6; padding-top: 16px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em; color: #6E6D6B;">
            Stockholm &bull; London &bull; Archipelago Desk
          </div>
        </div>
      </div>
    `,
  });

  if (receiptResult.error) {
    console.error("Resend error (client receipt):", receiptResult.error);
  }

  return { success: true, delivered: true };
}
