// Server-only Resend Transactional Email integration
// Never import this file from client components.

export interface EmailSendResult {
  sent: boolean;
  providerMessageId?: string;
  status: "sent" | "failed" | "skipped";
  error?: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function brandEmailWrapper(title: string, contentHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#FAF8F2;font-family:Arial,sans-serif;color:#191919;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E9E1D4;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="background:#064B38;padding:24px 28px;border-bottom:3px solid #C49A43;">
          <p style="margin:0;font-size:11px;letter-spacing:0.24em;text-transform:uppercase;color:#E5C16E;">AMAR Tours &amp; Travels</p>
          <h1 style="margin:8px 0 0;font-size:22px;font-weight:600;color:#FFFFFF;">${escapeHtml(title)}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;font-size:14px;line-height:1.65;color:#2A2622;">
          ${contentHtml}
        </td>
      </tr>
      <tr>
        <td style="background:#FAF8F2;padding:18px 28px;border-top:1px solid #E9E1D4;font-size:12px;color:#77716A;">
          AMAR Tours &amp; Travels &bull; Opp. HP Petrol Station, Poonoor, Unnikulam P.O, Calicut, Kerala, India<br/>
          Phone: +91 70348 13597 | +91 75588 66866 | +91 80757 17840 &bull; Email: qamartoursprn@gmail.com
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

async function sendViaResend(params: {
  to: string;
  subject: string;
  html: string;
}): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || "AMAR Tours & Travels <onboarding@resend.dev>";

  if (!apiKey) {
    return {
      sent: false,
      status: "skipped",
      error: "RESEND_API_KEY is not configured.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      return {
        sent: false,
        status: "failed",
        error: data?.message || `Resend HTTP ${res.status}`,
      };
    }

    return { sent: true, status: "sent", providerMessageId: data?.id };
  } catch (err) {
    return {
      sent: false,
      status: "failed",
      error: err instanceof Error ? err.message : "Network error calling Resend",
    };
  }
}

export async function sendAdminEnquiryAlert(params: {
  referenceId: string;
  fullName: string;
  phone: string;
  email?: string | null;
  serviceType: string;
  destination?: string | null;
  travelDate?: string | null;
  message?: string | null;
}): Promise<EmailSendResult> {
  const adminEmail =
    process.env.ADMIN_NOTIFICATION_EMAIL || "qamartoursprn@gmail.com";
  const ref = params.referenceId.slice(0, 8).toUpperCase();

  const html = brandEmailWrapper(
    "New Customer Enquiry",
    `
      <p>A new enquiry has been submitted on the AMAR Tours &amp; Travels website.</p>
      <table width="100%" cellpadding="6" style="border-collapse:collapse;margin-top:12px;">
        <tr><td style="color:#77716A;width:140px;">Reference ID</td><td><strong>${ref}</strong></td></tr>
        <tr><td style="color:#77716A;">Customer Name</td><td>${escapeHtml(params.fullName)}</td></tr>
        <tr><td style="color:#77716A;">Phone</td><td>${escapeHtml(params.phone)}</td></tr>
        <tr><td style="color:#77716A;">Email</td><td>${escapeHtml(params.email || "Not provided")}</td></tr>
        <tr><td style="color:#77716A;">Service</td><td>${escapeHtml(params.serviceType)}</td></tr>
        <tr><td style="color:#77716A;">Destination</td><td>${escapeHtml(params.destination || "Not specified")}</td></tr>
        <tr><td style="color:#77716A;">Travel Date</td><td>${escapeHtml(params.travelDate || "Not specified")}</td></tr>
        <tr><td style="color:#77716A;">Message</td><td>${escapeHtml(params.message || "—")}</td></tr>
      </table>
    `
  );

  return sendViaResend({
    to: adminEmail,
    subject: "New Customer Enquiry – AMAR Tours & Travels",
    html,
  });
}

export async function sendCustomerAcknowledgementEmail(params: {
  toEmail: string;
  referenceId: string;
  fullName: string;
  serviceType: string;
}): Promise<EmailSendResult> {
  const ref = params.referenceId.slice(0, 8).toUpperCase();

  const html = brandEmailWrapper(
    "Your Enquiry Has Been Received",
    `
      <p>Dear ${escapeHtml(params.fullName)},</p>
      <p>Thank you for contacting <strong>AMAR Tours &amp; Travels</strong>. We have received your <strong>${escapeHtml(params.serviceType)}</strong> enquiry.</p>
      <p style="background:#FAF8F2;border:1px solid #E9E1D4;border-radius:10px;padding:12px 16px;">
        <strong>Enquiry Reference:</strong> ${ref}
      </p>
      <p>Our travel team will review your requirements and reach out to you shortly to assist with your plans.</p>
      <p>Warm regards,<br/><strong>AMAR Tours &amp; Travels Team</strong></p>
    `
  );

  return sendViaResend({
    to: params.toEmail,
    subject: "Your Enquiry Has Been Received – AMAR Tours & Travels",
    html,
  });
}
