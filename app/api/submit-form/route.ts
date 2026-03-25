import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { resend } from "@/lib/resend";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    const supporter = await prisma.supporter.create({
      data: {
        name,
        email,
        phone: phone || null,
        message: message || null,
      },
    });

    // 1) Thank-you email to supporter
    await resend.emails.send({
      from: "Campaign Team <onboarding@resend.dev>", // replace later with your verified domain sender
      to: email,
      subject: "Thank you for joining the campaign",
      html: `
        <h2>Thank you, ${name}!</h2>
        <p>We appreciate your support for the campaign.</p>
        <p>We received your information and will be in touch soon.</p>
        <hr />
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
        <p><strong>Message:</strong> ${message || "No message provided"}</p>
      `,
    });

    // 2) Notification email to campaign team
    if (process.env.CAMPAIGN_NOTIFICATION_EMAIL) {
      await resend.emails.send({
        from: "Campaign Website <onboarding@resend.dev>", // replace later with your verified domain sender
        to: process.env.CAMPAIGN_NOTIFICATION_EMAIL,
        subject: "New campaign supporter submitted the form",
        html: `
          <h2>New Supporter Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || "Not provided"}</p>
          <p><strong>Message:</strong> ${message || "No message provided"}</p>
        `,
      });
    }

    return NextResponse.json({ success: true, supporter });
  } catch (error) {
    console.error("Form submission error:", error);
    return NextResponse.json(
      { error: "Failed to save data" },
      { status: 500 }
    );
  }
}