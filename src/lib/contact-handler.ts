import { z } from "zod";

const allowedHosts = new Set(["shannonholmes.com", "www.shannonholmes.com"]);
const schema = z.object({
  name: z.string().trim().min(1).max(160).regex(/^[^\r\n]+$/),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(200),
  message: z.string().trim().min(1).max(3000),
  token: z.string().min(1).max(2048),
});

type ContactEnv = {
  TURNSTILE_SECRET_KEY?: string;
  CONTACT_DESTINATION_EMAIL?: string;
  SEND_EMAIL?: {
    send(message: {
      from: string;
      to: string;
      replyTo: string;
      subject: string;
      text: string;
    }): Promise<unknown>;
  };
};

function reply(status: number, message: string): Response {
  return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
}

async function readJson(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 32768) {
        await reader.cancel();
        throw new Error("Request too large");
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

export async function handleContact(request: Request, runtimeEnv: unknown): Promise<Response> {
  const url = new URL(request.url);
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { Allow: "POST" } });
  }
  if (!allowedHosts.has(url.hostname) || request.headers.get("origin") !== url.origin) {
    return reply(403, "This request is not allowed.");
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return reply(415, "Please use the website contact form.");
  }

  let body: unknown;
  try {
    body = await readJson(request);
  } catch {
    return reply(400, "Invalid form submission.");
  }
  const parsed = schema.safeParse(body);
  if (!parsed.success) return reply(400, "Please check your form details and try again.");

  const env = runtimeEnv as ContactEnv | undefined;
  if (!env?.TURNSTILE_SECRET_KEY || !env.CONTACT_DESTINATION_EMAIL || !env.SEND_EMAIL) {
    console.error("Contact form runtime configuration is incomplete.");
    return reply(503, "Messaging is temporarily unavailable. Please use the direct contact email.");
  }

  const { name, email, company, message, token } = parsed.data;
  try {
    const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: token }),
      signal: AbortSignal.timeout(10000),
    });
    if (!verification.ok) return reply(503, "Verification is temporarily unavailable. Please try again.");
    const result = (await verification.json()) as {
      success?: boolean;
      hostname?: string;
      action?: string;
    };
    if (!result.success || result.hostname !== url.hostname || result.action !== "contact") {
      return reply(403, "Verification expired or failed. Please complete it again.");
    }
  } catch {
    return reply(503, "Verification is temporarily unavailable. Please try again.");
  }

  try {
    await env.SEND_EMAIL.send({
      from: "contact@shannonholmes.com",
      to: env.CONTACT_DESTINATION_EMAIL,
      replyTo: email,
      subject: "New portfolio correspondence",
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        ...(company ? [`Company / Role: ${company}`] : []),
        "",
        message,
      ].join("\n"),
    });
    return reply(200, "Thank you for reaching out. Your message has been sent.");
  } catch {
    console.error("Portfolio contact email sending failed.");
    return reply(502, "Your message could not be sent. Please try again or use the direct contact email.");
  }
}
