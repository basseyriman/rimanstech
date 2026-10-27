import { Resend } from "resend";
import { site } from "@/lib/site";

export async function sendBriefEmail(input: {
  name: string;
  email: string;
  organisation?: string;
  intent: string;
  message: string;
}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;

  const from = process.env.EMAIL_FROM || `RimansTech <${site.email}>`;
  const to = process.env.CONTACT_EMAIL || site.email;
  const resend = new Resend(key);

  const { data, error } = await resend.emails.send({
    from,
    to,
    replyTo: input.email,
    subject: `Brief · ${input.intent} · ${input.name}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Organisation: ${input.organisation || "—"}`,
      `Intent: ${input.intent}`,
      "",
      input.message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend rejected the brief:", error);
    throw new Error(error.message);
  }

  console.info("Resend accepted the brief:", data?.id, "to", to);
}
