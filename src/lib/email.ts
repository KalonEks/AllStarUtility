import { Resend } from "resend";
import { emailEvents, inquiries } from "@/db/schema";
import { getDb } from "@/lib/db";
import { inquiryEmailContent } from "@/lib/inquiry-email";

type InquiryRow = typeof inquiries.$inferSelect;

export async function sendInquiryEmail(inquiry: InquiryRow) {
  const db = getDb();
  const provider = process.env.EMAIL_PROVIDER || "resend";
  const apiKey = process.env.EMAIL_API_KEY;
  const from = process.env.EMAIL_FROM || "All-Star Utilities <no-reply@allstarutilities.com>";
  const to = process.env.INQUIRY_TO_EMAIL || "jim@mb-servicesllc.com";
  const dashboardUrl = `${process.env.APP_URL || "http://localhost:3000"}/admin/inquiries/${inquiry.id}`;
  const { subject, text, html } = inquiryEmailContent(inquiry, dashboardUrl);

  if (!apiKey || provider !== "resend") {
    await db.insert(emailEvents).values({
      inquiryId: inquiry.id,
      provider,
      toEmail: to,
      fromEmail: from,
      subject,
      status: "skipped",
      error: "EMAIL_API_KEY missing or EMAIL_PROVIDER is not resend.",
    });
    return;
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to,
      subject,
      text,
      html,
    });

    if (result.error) {
      await db.insert(emailEvents).values({
        inquiryId: inquiry.id,
        provider,
        toEmail: to,
        fromEmail: from,
        subject,
        status: "failed",
        error: result.error.message,
      });
      return;
    }

    await db.insert(emailEvents).values({
      inquiryId: inquiry.id,
      provider,
      messageId: result.data?.id,
      toEmail: to,
      fromEmail: from,
      subject,
      status: "sent",
    });
  } catch (error) {
    await db.insert(emailEvents).values({
      inquiryId: inquiry.id,
      provider,
      toEmail: to,
      fromEmail: from,
      subject,
      status: "failed",
      error: error instanceof Error ? error.message : "Unknown email error",
    });
  }
}
