# Public marketing site

The public pages live in `src/app/(site)/`: `/`, `/pricing`, `/faq`, `/contact`,
`/disclaimer`, `/privacy-policy` and `/terms-of-service`, plus the 404 page in
`src/app/not-found.tsx`. Account pages (`/login`, `/signup`, `/dashboard`, ...) live in
`src/app/(account)/` and keep the original Tailwind look; route groups do not change URLs.

## Styling

The designer's CSS is generated into `src/components/site/site.css`, scoped under the
`.qd-site` wrapper so it cannot affect the app. Do not edit that file by hand. To update it
from a new handoff folder:

    node scripts/scope-site-css.mjs <handoff-folder>

`scripts/site-base.css` undoes Tailwind's reset inside the wrapper. Images and videos are in
`public/site/`.

## Open items

- `/privacy-policy` and `/terms-of-service` show a placeholder: the handoff text belonged to
  another company. The disclaimer is a draft. All three are `noindex`, left out of the
  sitemap, and not linked from the menu or footer.
- The contact form opens an email draft to support@qrdose.com; there is no backend.
- The homepage testimonial is a placeholder quote.
- Old `*.html` URLs redirect to the clean routes (`next.config.ts`).
