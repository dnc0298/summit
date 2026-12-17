"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";

export default function Turnstile({ siteKey, onToken, resetVersion }) {
  const containerRef = useRef(null);
  const widgetRef = useRef(null);
  const [scriptReady, setScriptReady] = useState(false);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!scriptReady || !siteKey || !containerRef.current || !window.turnstile) return;
    let active = true;
    widgetRef.current = window.turnstile.render(containerRef.current, {
      sitekey: siteKey,
      action: "contact",
      theme: "dark",
      size: containerRef.current.clientWidth < 300 ? "compact" : "flexible",
      language: "ro",
      "response-field": false,
      callback: (token) => { if (active) { setError(""); onToken(token); } },
      "expired-callback": () => { if (active) onToken(""); },
      "error-callback": () => {
        if (active) { onToken(""); setError("Verificarea antirobot nu a reușit. Încearcă din nou."); }
      },
      "timeout-callback": () => {
        if (active) { onToken(""); setError("Verificarea a expirat. Încearcă din nou."); }
      },
    });
    return () => {
      active = false;
      if (widgetRef.current !== null) window.turnstile?.remove(widgetRef.current);
      widgetRef.current = null;
    };
  }, [scriptReady, onToken, retry, siteKey]);

  useEffect(() => {
    if (!resetVersion || widgetRef.current === null) return;
    onToken("");
    window.turnstile?.reset(widgetRef.current);
  }, [resetVersion, onToken]);

  const retryVerification = useCallback(() => {
    setError("");
    onToken("");
    setRetry((version) => version + 1);
  }, [onToken]);

  if (!siteKey) {
    return <p role="status" className="font-hybi text-sm text-white/60">Formularul este temporar indisponibil. Mă poți contacta direct prin e-mail.</p>;
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <Script
        id="cloudflare-turnstile"
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setScriptReady(true)}
        onError={() => { onToken(""); setError("Verificarea antirobot nu s-a putut încărca. Reîncarcă pagina sau contactează-mă prin e-mail."); }}
      />
      <div ref={containerRef} className="min-h-[65px] w-full min-w-0 max-w-full" />
      {!scriptReady && !error ? <p role="status" className="font-hybi text-sm text-white/60">Se încarcă verificarea antirobot...</p> : null}
      {error ? (
        <div role="alert" className="font-hybi text-sm text-red-300">
          <p>{error}</p>
          {scriptReady ? <button type="button" onClick={retryVerification} className="mt-2 cursor-pointer underline underline-offset-4">Reîncearcă verificarea</button> : null}
        </div>
      ) : null}
    </div>
  );
}
