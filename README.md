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
