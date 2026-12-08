import type { inquiries } from "@/db/schema";
import {
  formatHowHeard,
  formatInquiryAddress,
  formatPropertyType,
  formatServicesNeeded,
  formatUrgency,
  toTitleCase,
} from "@/lib/display-format";
import { formatUsNationalPhone } from "@/lib/us-contact";

type InquiryRow = typeof inquiries.$inferSelect;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function urgencyColor(urgency: string) {
  if (urgency === "emergency-now") return "#d71920";
  if (urgency === "within-24-hours") return "#b45309";
  if (urgency === "this-week") return "#0b63ce";
  return "#334155";
}

function phoneHref(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.length === 10 ? `tel:+1${digits}` : `tel:${digits}`;
}

export function inquiryEmailContent(inquiry: InquiryRow, dashboardUrl: string) {
  const name = `${inquiry.firstName} ${inquiry.lastName}`.trim();
  const phone = formatUsNationalPhone(inquiry.phone);
  const city = toTitleCase(inquiry.city);
  const urgency = formatUrgency(inquiry.urgency);
  const services = formatServicesNeeded(inquiry.serviceNeeded);
  const propertyType = formatPropertyType(inquiry.propertyType);
  const address = formatInquiryAddress({
    serviceAddress: inquiry.serviceAddress,
    addressLine2: inquiry.addressLine2,
    city,
    state: inquiry.state,
    zip: inquiry.zip,
  });
  const heard = formatHowHeard(inquiry.howHeard);
  const source = inquiry.utmSource || inquiry.source || "";
  const details = inquiry.currentIssue?.trim() || "";
  const accent = urgencyColor(inquiry.urgency);

  const text = [
    `New consultation from ${name}`,
    "",
    urgency,
    "",
    "Contact",
    name,
    phone,
    inquiry.email,
    "",
    "Property",
    address,
    propertyType,
    "",
    "Request",
    services,
    heard && heard !== "No referral selected" ? `Heard about us: ${heard}` : "",
    source ? `Source: ${source}` : "",
    "",
    "Issue",
    inquiry.message,
    details ? "" : null,
    details ? "Additional details" : null,
    details || null,
    "",
    `Open in the dashboard: ${dashboardUrl}`,
  ]
    .filter((line) => line !== null && line !== "")
    .join("\n");

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:0 0 4px;font-size:12px;line-height:16px;color:#64748b;font-weight:700;">${escapeHtml(label)}</td>
    </tr>
    <tr>
      <td style="padding:0 0 16px;font-size:16px;line-height:24px;color:#0f172a;">${value}</td>
    </tr>`;

  const html = `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:0;background:#f4f6f8;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8;padding:24px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
            <tr>
              <td style="padding:20px 24px;background:#0b1220;">
                <p style="margin:0;font-family:Arial,sans-serif;font-size:13px;letter-spacing:0.08em;color:#93c5fd;font-weight:700;">ALL-STAR UTILITIES</p>
                <p style="margin:8px 0 0;font-family:Arial,sans-serif;font-size:22px;line-height:28px;color:#ffffff;font-weight:700;">New consultation</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 24px 8px;font-family:Arial,sans-serif;">
                <p style="display:inline-block;margin:0 0 18px;padding:6px 10px;border-radius:999px;background:${accent};color:#ffffff;font-size:12px;font-weight:700;letter-spacing:0.04em;">${escapeHtml(urgency.toUpperCase())}</p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  ${row("Contact", `<a href="${phoneHref(phone)}" style="color:#0b63ce;text-decoration:none;font-weight:700;">${escapeHtml(phone)}</a><br>${escapeHtml(name)}<br><a href="mailto:${escapeHtml(inquiry.email)}" style="color:#0b63ce;text-decoration:none;">${escapeHtml(inquiry.email)}</a>`)}
                  ${row("Property", `${escapeHtml(address)}<br><span style="color:#475569;">${escapeHtml(propertyType)}</span>`)}
                  ${row("Service", escapeHtml(services))}
                  ${heard && heard !== "No referral selected" ? row("Referral", escapeHtml(heard)) : ""}
                  ${source ? row("Source", escapeHtml(source)) : ""}
                </table>
                <p style="margin:0 0 8px;font-size:12px;line-height:16px;color:#64748b;font-weight:700;">Issue</p>
                <p style="margin:0 0 16px;padding:14px 16px;background:#f8fafc;border-left:4px solid ${accent};font-size:16px;line-height:24px;color:#0f172a;white-space:pre-wrap;">${escapeHtml(inquiry.message)}</p>
                ${
                  details
                    ? `<p style="margin:0 0 8px;font-size:12px;line-height:16px;color:#64748b;font-weight:700;">Additional details</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:24px;color:#0f172a;white-space:pre-wrap;">${escapeHtml(details)}</p>`
                    : ""
                }
                <a href="${escapeHtml(dashboardUrl)}" style="display:inline-block;padding:12px 16px;background:#d71920;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;border-radius:8px;">Open in the dashboard</a>
              </td>
            </tr>
            <tr>
              <td style="padding:8px 24px 20px;font-family:Arial,sans-serif;font-size:12px;line-height:18px;color:#94a3b8;">Sent because this inquiry was submitted on the website.</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject: `New consultation — ${urgency} — ${city}`,
    text,
    html,
  };
}
