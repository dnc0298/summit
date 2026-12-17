const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export async function verifyTurnstile(token, hostname) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: false, unavailable: true };
  if (typeof token !== "string" || !token || token.length > 2048) return { ok: false };

  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return { ok: false, unavailable: true };
    const result = await response.json();
    return {
      ok: result.success === true && result.action === "contact" &&
        typeof result.hostname === "string" && result.hostname.toLowerCase() === hostname.toLowerCase(),
    };
  } catch {
    return { ok: false, unavailable: true };
  }
}
