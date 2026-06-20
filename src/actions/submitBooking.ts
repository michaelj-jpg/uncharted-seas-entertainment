"use server";

import { supabase } from "@/lib/supabase";
import { google } from "googleapis";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitBooking(formData: FormData) {
  const data = {
    full_name: formData.get("full_name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    event_date: formData.get("eventDate"),
    venue: formData.get("eventVenue"),
    service_needed: formData.get("serviceNeeded"),
    event_details: formData.get("eventDetails"),
  };

  console.log("Received booking request:", data);

  const { error } = await supabase.from('bookings').insert([data]);

  if (error) {
    console.error("Supabase insert error:", error);
    return { success: false, error: "Failed to submit booking request. Please try again later." };
  }

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });

    const event = {
      summary: data.full_name as string,
      description: `Phone: ${data.phone}\nVenue: ${data.venue}\nService Needed: ${data.service_needed}\nEvent Details: ${data.event_details}`,
      start: { date: data.event_date as string },
      end: { date: data.event_date as string },
    };

    await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      requestBody: event,
    });
  } catch (calendarError) {
    console.error("Google Calendar sync failed:", calendarError);
  }

  try {
    await resend.emails.send({
      from: 'bookings@unchartedseasentertainment.com',
      to: ['michaelj@unchartedseasentertainment.com', 'siren@unchartedseasentertainment.com'],
      subject: 'New Booking Request: ' + data.full_name,
      html: `
        <h2>New Booking Request</h2>
        <p><strong>Name:</strong> ${data.full_name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Phone:</strong> ${data.phone}</p>
        <p><strong>Date:</strong> ${data.event_date}</p>
        <p><strong>Venue:</strong> ${data.venue}</p>
        <p><strong>Service Needed:</strong> ${data.service_needed}</p>
        <p><strong>Event Details:</strong><br/>${data.event_details}</p>
      `,
    });
  } catch (emailError) {
    console.error("Resend email failed:", emailError);
  }

  // Simulate a network delay for the form submission
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return { success: true };
}
