import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { sendWhatsAppAcknowledgement } from "@/lib/notifications/whatsapp";
import {
  sendAdminEnquiryAlert,
  sendCustomerAcknowledgementEmail,
} from "@/lib/notifications/email";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim() || null;
    const serviceType = String(body.service || body.serviceType || "General Enquiry").trim();
    const destination = String(body.destination || "").trim() || null;
    const travelDate = String(body.travelDate || "").trim() || null;
    const travellers = Math.max(1, Math.min(999, Number(body.travellers || 1)));
    const message = String(body.message || "").trim() || null;

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: "Full name and phone number are required." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!url || !serviceKey) {
      return NextResponse.json(
        {
          error:
            "Enquiry database is not yet connected. Please configure Supabase environment variables or contact us directly on WhatsApp.",
        },
        { status: 503 }
      );
    }

    const supabase = createClient(url, serviceKey, {
      auth: { persistSession: false },
    });

    const { data: enquiry, error: insertError } = await supabase
      .from("enquiries")
      .insert({
        full_name: fullName,
        phone,
        email,
        service_type: serviceType,
        destination,
        travel_date: travelDate,
        travellers,
        message,
        status: "New",
      })
      .select("id")
      .single();

    if (insertError) {
      return NextResponse.json(
        { error: "Unable to save your enquiry. Please try again later." },
        { status: 500 }
      );
    }

    // Route service-specific metadata to its dedicated table
    const extras = body.extras || {};
    if (serviceType.toLowerCase().includes("flight")) {
      await supabase.from("flight_requests").insert({
        enquiry_id: enquiry.id,
        full_name: fullName,
        phone,
        email,
        trip_type: extras.tripType === "Round-Trip" ? "Round-Trip" : "One-Way",
        departure_city: extras.departureCity || null,
        destination_city: extras.destinationCity || destination,
        departure_date: extras.departureDate || travelDate,
        return_date: extras.returnDate || null,
        passengers: Number(extras.passengers || travellers) || 1,
        travel_class: extras.travelClass || "Economy",
        notes: message,
        status: "New",
      });
    } else if (serviceType.toLowerCase().includes("visa")) {
      await supabase.from("visa_requests").insert({
        enquiry_id: enquiry.id,
        full_name: fullName,
        phone,
        email,
        destination_country: extras.country || destination,
        visa_category: extras.visaType || null,
        travel_date: extras.travelDate || travelDate,
        message,
        status: "New",
      });
    } else if (serviceType.toLowerCase().includes("passport")) {
      await supabase.from("passport_requests").insert({
        enquiry_id: enquiry.id,
        full_name: fullName,
        phone,
        email,
        application_type: extras.applicationType || null,
        message,
        status: "New",
      });
    }

    // Non-blocking Phase 5 automation: record notification, preferences & send acks
    const notificationType = serviceType.toLowerCase().includes("flight")
      ? "flight_request"
      : serviceType.toLowerCase().includes("visa")
      ? "visa_request"
      : serviceType.toLowerCase().includes("umrah")
      ? "umrah_enquiry"
      : serviceType.toLowerCase().includes("holiday")
      ? "package_enquiry"
      : "new_enquiry";

    await Promise.allSettled([
      supabase.from("notifications").insert({
        type: notificationType,
        title: `New ${serviceType} enquiry`,
        body: `${fullName} (${phone})${destination ? ` – ${destination}` : ""}`,
        enquiry_id: enquiry.id,
      }),
      supabase.from("customer_preferences").insert({
        enquiry_id: enquiry.id,
        whatsapp_ack_consent: body.whatsappConsent !== false,
        email_ack_consent: body.emailConsent !== false,
        marketing_consent: Boolean(body.marketingConsent),
      }),
      supabase.from("communication_logs").insert({
        enquiry_id: enquiry.id,
        channel: "system",
        direction: "internal",
        event_type: "enquiry_received",
        delivery_status: "delivered",
        actor: "system",
      }),
    ]);

    // Trigger external messaging asynchronously without failing the saved enquiry
    const [waResult, adminMailResult, custMailResult] = await Promise.all([
      body.whatsappConsent !== false
        ? sendWhatsAppAcknowledgement({
            toPhone: phone,
            customerName: fullName,
            serviceType,
            referenceId: enquiry.id,
          })
        : Promise.resolve({ sent: false, status: "skipped" as const, providerMessageId: undefined, error: "Opted out" }),
      sendAdminEnquiryAlert({
        referenceId: enquiry.id,
        fullName,
        phone,
        email,
        serviceType,
        destination,
        travelDate,
        message,
      }),
      email && body.emailConsent !== false
        ? sendCustomerAcknowledgementEmail({
            toEmail: email,
            referenceId: enquiry.id,
            fullName,
            serviceType,
          })
        : Promise.resolve({ sent: false, status: "skipped" as const, providerMessageId: undefined, error: "No email or opted out" }),
    ]);

    await Promise.allSettled([
      supabase.from("communication_logs").insert({
        enquiry_id: enquiry.id,
        channel: "whatsapp",
        direction: "outbound",
        event_type: "customer_acknowledgement",
        recipient: phone,
        provider_message_id: waResult.providerMessageId || null,
        delivery_status: waResult.status,
        error_message: waResult.error || null,
        actor: "system",
      }),
      supabase.from("communication_logs").insert({
        enquiry_id: enquiry.id,
        channel: "email",
        direction: "outbound",
        event_type: "admin_alert",
        recipient: process.env.ADMIN_NOTIFICATION_EMAIL || "qamartoursprn@gmail.com",
        provider_message_id: adminMailResult.providerMessageId || null,
        delivery_status: adminMailResult.status,
        error_message: adminMailResult.error || null,
        actor: "system",
      }),
      email
        ? supabase.from("communication_logs").insert({
            enquiry_id: enquiry.id,
            channel: "email",
            direction: "outbound",
            event_type: "customer_acknowledgement",
            recipient: email,
            provider_message_id: custMailResult.providerMessageId || null,
            delivery_status: custMailResult.status,
            error_message: custMailResult.error || null,
            actor: "system",
          })
        : Promise.resolve(),
    ]);

    return NextResponse.json(
      { ok: true, id: enquiry.id },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
