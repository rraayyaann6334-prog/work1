// Server-only WhatsApp Business Cloud API integration
// Never import this file from client components.

export interface WhatsAppSendResult {
  sent: boolean;
  providerMessageId?: string;
  status: "sent" | "failed" | "skipped";
  error?: string;
}

export async function sendWhatsAppAcknowledgement(params: {
  toPhone: string;
  customerName: string;
  serviceType: string;
  referenceId: string;
}): Promise<WhatsAppSendResult> {
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    return {
      sent: false,
      status: "skipped",
      error: "WhatsApp Cloud API credentials are not configured.",
    };
  }

  const normalizedPhone = params.toPhone.replace(/\D/g, "");
  if (!normalizedPhone) {
    return { sent: false, status: "failed", error: "Invalid recipient phone number." };
  }

  const messageBody = [
    `Hello ${params.customerName},`,
    "",
    "Thank you for contacting AMAR Tours & Travels.",
    "",
    `We have received your ${params.serviceType} enquiry (Ref: ${params.referenceId.slice(0, 8).toUpperCase()}).`,
    "",
    "Our travel team will review your requirements and get in touch with you.",
    "",
    "Thank you for choosing AMAR Tours & Travels.",
  ].join("\n");

  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: normalizedPhone,
          type: "text",
          text: { body: messageBody },
        }),
      }
    );

    const data = await res.json();
    if (!res.ok) {
      return {
        sent: false,
        status: "failed",
        error: data?.error?.message || `WhatsApp API HTTP ${res.status}`,
      };
    }

    return {
      sent: true,
      status: "sent",
      providerMessageId: data?.messages?.[0]?.id,
    };
  } catch (err) {
    return {
      sent: false,
      status: "failed",
      error: err instanceof Error ? err.message : "Network error calling WhatsApp API",
    };
  }
}
