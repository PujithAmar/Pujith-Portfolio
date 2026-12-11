export interface ContactNotificationPayload {
  name: string;
  email: string;
  message: string;
}

export interface ResendConfig {
  apiKey?: string;
  toEmail?: string;
  fromEmail?: string;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/**
 * Sends a portfolio contact notification via Resend's HTTPS API.
 * Logs errors rather than throwing so saved database messages are never lost.
 */
export async function sendContactNotification(
  payload: ContactNotificationPayload,
  config: ResendConfig,
): Promise<void> {
  const apiKey = config.apiKey?.trim();
  if (!apiKey) {
    console.warn(
      JSON.stringify({
        message: "RESEND_API_KEY is not configured; skipping email notification",
      }),
    );
    return;
  }

  const toEmail = config.toEmail?.trim() || "pujithamar@gmail.com";
  const fromEmail =
    config.fromEmail?.trim() || "Portfolio Contact <onboarding@resend.dev>";

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeMessage = escapeHtml(payload.message).replaceAll("\n", "<br />");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: payload.email,
        subject: `New Portfolio Inquiry from ${payload.name}`,
        text: [
          `Name: ${payload.name}`,
          `Email: ${payload.email}`,
          "",
          "Message:",
          payload.message,
        ].join("\n"),
        html: `
          <div style="font-family: sans-serif; line-height: 1.6; color: #111827;">
            <h2 style="margin-bottom: 12px;">New Portfolio Contact Submission</h2>
            <p><strong>Identity:</strong> ${safeName}</p>
            <p><strong>Return Address:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
            <p><strong>Payload:</strong></p>
            <p>${safeMessage}</p>
          </div>
        `.trim(),
      }),
    });

    if (!response.ok) {
      const details = await response.text();
      console.error(
        JSON.stringify({
          message: "Resend email notification failed",
          status: response.status,
          details,
        }),
      );
    }
  } catch (err) {
    console.error(
      JSON.stringify({
        message: "Resend email notification request error",
        error: err instanceof Error ? err.message : String(err),
      }),
    );
  }
}
