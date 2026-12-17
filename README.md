# Summit

Website built with Next.js, React, JavaScript and Tailwind CSS.

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run lint
npm run build
npm start
```

All application components use JavaScript (`.js`). Styling lives in Tailwind utilities, with shared theme, keyframes, accessibility and responsive rules in `app/globals.css`. There are no component CSS files or styled-jsx blocks.

Motion and the existing graphics libraries are retained for the site's effects. Dynamic animation values still use React styles and CSS variables. SVGs contain their own vector appearance.

## Contact form

The server route `app/api/contact/route.js` uses `RESEND_API_KEY`. Keep it in `.env.local` for development and configure it in the hosting environment for production. Never commit secrets.

The form also requires Cloudflare Turnstile (Managed widget):

- `NEXT_TURNSTILE_SITE_KEY`: public widget key, passed explicitly by the server Contact page to the browser widget. `NEXT_PUBLIC_TURNSTILE_SITE_KEY` remains supported as a fallback.
- `TURNSTILE_SECRET_KEY`: private verification key, server only.

Allow `summit-six-alpha.vercel.app` and your production domain in the widget's hostname settings. Set both variables in `.env.local` and Vercel, then rebuild/redeploy because the Contact page is prerendered. Only the public site key is passed to the browser; the secret stays in the server verification code. Do not send private keys in chat or commit them. Without these keys, the form fails closed and displays a direct email alternative.

Tokens are checked on the server for success, the `contact` action and the request hostname. Every submission consumes a verification; the widget resets after success or failure. For local UI checks, use Cloudflare's documented dummy sitekey and secret in a separate test environment. Never use dummy keys in production.
