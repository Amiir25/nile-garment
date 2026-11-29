import "server-only";

/**
 * Delivers a message to the business owner. Configure ONE OR MORE channels with env vars
 * (see .env.example). With nothing configured it just logs – handy for local development.
 */
type Message = { subject: string; text: string; replyTo?: string };

export type NotifyResult = { configured: boolean; delivered: boolean };

export async function notify({ subject, text, replyTo }: Message): Promise<NotifyResult> {
  const {
    TELEGRAM_BOT_TOKEN,
    TELEGRAM_CHAT_ID,
    RESEND_API_KEY,
    ORDER_EMAIL_TO,
    ORDER_EMAIL_FROM,
  } = process.env;

  const jobs: Promise<Response>[] = [];

  if (TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID) {
    jobs.push(
      fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: `${subject}\n\n${text}` }),
      })
    );
  }

  if (RESEND_API_KEY && ORDER_EMAIL_TO) {
    jobs.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: ORDER_EMAIL_FROM || "Website <onboarding@resend.dev>",
          to: [ORDER_EMAIL_TO],
          subject,
          text,
          ...(replyTo ? { reply_to: replyTo } : {}),
        }),
      })
    );
  }

  if (jobs.length === 0) {
    console.log(`[notify – no channel configured]\n${subject}\n\n${text}`);
    return { configured: false, delivered: false };
  }

  const results = await Promise.allSettled(jobs);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) console.error("[notify] all channels failed", results);
  return { configured: true, delivered };
}
