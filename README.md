# Roshin & Robin — Wedding Invitation

A mobile-first cinematic wedding invitation built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Edit the invitation

All names, date, time, venue, map link, Bible verse, story, blessing, music path, and gallery images live in:

`app/wedding-config.ts`

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import it at vercel.com/new.
3. Set `NEXT_PUBLIC_SITE_URL` to the final production URL.
4. Deploy. Vercel detects Next.js automatically.

The site includes Open Graph/WhatsApp metadata, a web app manifest, responsive optimized images, keyboard-accessible gallery controls, reduced-motion support, semantic labels, and touch-first scratch interaction.

## Deploy with the Vercel CLI

```bash
pnpm dlx vercel
pnpm dlx vercel --prod
```

After deployment, add `NEXT_PUBLIC_SITE_URL` in the Vercel project settings and redeploy so social sharing uses the canonical production URL.

## Other hosting

Any Node.js host can run:

```bash
pnpm install --frozen-lockfile
pnpm build
pnpm start
```

Use Node.js 20 or newer and expose port `3000` (or set the host platform's `PORT` variable).
