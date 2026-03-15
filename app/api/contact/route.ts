import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);

  if (!body || !body.name || !body.email || !body.message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const { name, email, message } = body as {
    name: string;
    email: string;
    message: string;
  };

  const { error } = await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "pablomv97@icloud.com",
    subject: `New booking inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0a0a0a;color:#f0ebe3;padding:32px;border:1px solid rgba(255,255,255,0.08);">
        <h2 style="font-size:20px;font-weight:500;margin-bottom:24px;color:#c8a96e;">New Booking Inquiry — Deiby Tattoo</h2>
        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:8px 0;color:#7a7268;font-size:12px;text-transform:uppercase;letter-spacing:0.15em;width:80px;">Name</td>
            <td style="padding:8px 0;font-size:15px;">${name}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#7a7268;font-size:12px;text-transform:uppercase;letter-spacing:0.15em;">Email</td>
            <td style="padding:8px 0;font-size:15px;"><a href="mailto:${email}" style="color:#c8a96e;">${email}</a></td>
          </tr>
        </table>
        <hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:20px 0;" />
        <p style="color:#7a7268;font-size:12px;text-transform:uppercase;letter-spacing:0.15em;margin-bottom:8px;">Idea</p>
        <p style="font-size:15px;line-height:1.7;white-space:pre-wrap;">${message}</p>
      </div>
    `,
  });

  if (error) {
    console.error("[contact route] Resend error:", error);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
