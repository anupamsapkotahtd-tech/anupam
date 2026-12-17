# Anupam Sapkota – Portfolio Website

Frontend-only, bilingual (English/Nepali) static portfolio website for **Anupam Sapkota – Coffee Consultant & Educator**.

## Stack
- Astro (static output)
- Tailwind CSS
- TypeScript
- Web3Forms (frontend-only contact form)
- Vercel (hosting) + GitHub Actions (CI)

## Local development
```bash
npm install
npm run dev
```

## Build
```bash
npm run check
npm run build
npm run preview
```

## Content editing
- Site settings/contact/socials: `src/config/site.ts`
- English content: `src/content/en.ts`
- Nepali content: `src/content/ne.ts`
- Images: `public/images/`

## Contact form
The contact form posts to Web3Forms (no backend).
1. Create a free access key at https://web3forms.com/
2. Set `PUBLIC_WEB3FORMS_KEY` in Vercel (Project Settings → Environment Variables)
3. Redeploy

Until a key is set, the form shows a fallback message and direct contact links.

## Deployment (Vercel + GitHub)
1. Push this repo to GitHub.
2. Import the repo in Vercel (Framework: Astro).
3. Vercel will auto-deploy previews on PRs and production on `main`.
4. Add `PUBLIC_WEB3FORMS_KEY` env var when ready.
5. Connect domain `anupamsapkota.com` in Vercel and update DNS as instructed.

## Important content notes
- Do not publish placeholder contact details as real.
- Only publish verified stats/certifications/affiliations.
- Student testimonials must have permission before publishing.
- Replace placeholder portfolio/portrait images with real professional photos.
