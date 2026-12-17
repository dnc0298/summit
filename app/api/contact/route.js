export const runtime = "nodejs";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const RECIPIENT = "daniel.cheta@yahoo.com";
const MAX_FILE_SIZE = 4 * 1024 * 1024;
const MAX_REQUEST_SIZE = 5.5 * 1024 * 1024;

function getText(formData, name, maxLength = 2000) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_REQUEST_SIZE) {
    return Response.json(
      { error: "Solicitarea depășește dimensiunea permisă." },
      { status: 413 },
    );
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return Response.json(
          { error: "Solicitarea nu a putut fi verificată." },
          { status: 403 },
        );
      }
    } catch {
      return Response.json(
        { error: "Solicitarea nu a putut fi verificată." },
        { status: 403 },
      );
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || !process.env.TURNSTILE_SECRET_KEY) {
    return Response.json(
      { error: "Trimiterea nu este configurată încă." },
      { status: 503 },
    );
  }

  try {
    const formData = await request.formData();
    if (getText(formData, "companyWebsite", 200)) {
      // Honeypot anti-spam: return success to automated submissions without forwarding them.
      return Response.json({ ok: true });
    }

    const name = getText(formData, "name", 120);
    const email = getText(formData, "email", 254);
    const phone = getText(formData, "phone", 80);
    const website = getText(formData, "website", 500);
    const description = getText(formData, "description", 8000);
    const projectTypes = getText(formData, "projectTypes", 300);
    const budget = getText(formData, "budget", 100);

    if (!name || !description || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        {
          error:
            "Completează numele, e-mailul valid și descrierea proiectului.",
        },
        { status: 400 },
      );
    }

    const verification = await verifyTurnstile(
      formData.get("cf-turnstile-response"),
      new URL(request.url).hostname,
    );
    if (!verification.ok) {
      return Response.json(
        { error: verification.unavailable
          ? "Verificarea antirobot este temporar indisponibilă. Încearcă din nou mai târziu."
          : "Verificarea antirobot a expirat sau nu este validă. Reîncearcă verificarea." },
        { status: verification.unavailable ? 503 : 403 },
      );
    }

    const text = [
      `Nume: ${name}`,
      `E-mail: ${email}`,
      `Telefon: ${phone || "Nespecificat"}`,
      `Website existent: ${website || "Nespecificat"}`,
      `Tip proiect: ${projectTypes || "Nespecificat"}`,
      `Buget: ${budget || "Nespecificat"}`,
      "",
      "Descriere:",
      description,
    ].join("\n");

    const payload = {
      from: "SUMMIT. <onboarding@resend.dev>",
      to: [RECIPIENT],
      reply_to: email,
      subject: `Solicitare proiect — ${name.replace(/[\r\n]/g, " ")}`,
      text,
    };

    const brief = formData.get("brief");
    if (brief && typeof brief.arrayBuffer === "function" && brief.size > 0) {
      const filename = typeof brief.name === "string" ? brief.name : "";
      if (
        brief.size > MAX_FILE_SIZE ||
        brief.type !== "application/pdf" ||
        !filename.toLowerCase().endsWith(".pdf")
      ) {
        return Response.json(
          { error: "Brief-ul trebuie să fie PDF și să aibă maximum 4 MB." },
          { status: 400 },
        );
      }
      const fileBuffer = Buffer.from(await brief.arrayBuffer());
      if (
        fileBuffer.length < 5 ||
        fileBuffer.subarray(0, 5).toString("ascii") !== "%PDF-"
      ) {
        return Response.json(
          { error: "Fișierul atașat nu pare să fie un document PDF valid." },
          { status: 400 },
        );
      }
      const content = fileBuffer.toString("base64");
      const safeFilename =
        filename.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120) || "brief.pdf";
      payload.attachments = [{ filename: safeFilename, content }];
    }

    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!resendResponse.ok) {
      return Response.json(
        {
          error:
            "E-mailul nu a putut fi trimis. Verifică setările Resend și încearcă din nou.",
        },
        { status: 502 },
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { error: "A apărut o problemă la trimiterea solicitării." },
      { status: 500 },
    );
  }
}
import { verifyTurnstile } from "@/lib/turnstile";

