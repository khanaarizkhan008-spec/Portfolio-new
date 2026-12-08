import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please provide your name, email, and message." },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL || process.env.WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("[Contact Webhook] CONTACT_WEBHOOK_URL is not configured.");
      return NextResponse.json(
        { error: "Webhook URL is not configured on the server." },
        { status: 500 }
      );
    }

    const recipientEmail = "khanaarizkhan008@gmail.com";
    const timestamp = new Date().toISOString();

    let response: Response;
    if (webhookUrl.includes("discord.com/api/webhooks")) {
      response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: "Portfolio Contact Bot",
          embeds: [
            {
              title: "📬 New Portfolio Inquiry",
              color: 0x10b981,
              fields: [
                { name: "Sender Name", value: name, inline: true },
                { name: "Sender Email", value: email, inline: true },
                { name: "Recipient", value: recipientEmail, inline: false },
                { name: "Message", value: message, inline: false },
              ],
              footer: { text: `Submitted at ${new Date().toLocaleString()}` },
            },
          ],
        }),
      });
    } else if (webhookUrl.includes("hooks.slack.com")) {
      response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `*New Contact Message from ${name} (${email})*\n>${message}`,
        }),
      });
    } else {
      response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          recipient: recipientEmail,
          submittedAt: timestamp,
        }),
      });
    }

    const responseText = await response.text().catch(() => "");
    console.log(`[Contact Webhook] Status: ${response.status} ${response.statusText} ${responseText}`);

    if (!response.ok) {
      return NextResponse.json(
        { error: `Webhook returned ${response.status}: ${responseText || response.statusText}` },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Message dispatched successfully! I will get back to you shortly." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact webhook error:", error);
    return NextResponse.json(
      { error: "Failed to send message to webhook. Please try sending a direct email." },
      { status: 500 }
    );
  }
}
