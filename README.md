# Personal website

A quiet portfolio for a photographer, built on the Next.js 16 + shadcn/ui template
(`shadcn init --preset b5rR41Mtnc --template next`).

- One page: introduction, selected work, rates, contact
- Newsreader for display type, Inter for text, warm paper palette with a dark theme
- Photographs served through `next/image`, pricing as a real table on desktop and stacked rows on
  mobile

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

```bash
pnpm lint        # eslint
pnpm typecheck   # tsc --noEmit
pnpm build       # production build
pnpm format      # prettier
```

## Structure

```
app/
  layout.tsx        fonts, metadata, header/footer, Person structured data
  page.tsx          hero, work, introduction, rates, contact
  globals.css       design tokens, base styles, the `.eyebrow` utility
  robots.ts         robots.txt from site.url
  sitemap.ts        sitemap.xml from site.url
components/
  site-header.tsx   sticky header with a mobile menu
  site-footer.tsx
  work-gallery.tsx  asymmetric photograph grid
  pricing-table.tsx table for large screens, list for small ones
  theme-provider.tsx  next-themes wrapper (press `d` to toggle)
lib/site.ts        all editable content: identity, photos, subjects, prices
```

## Editing content

`lib/site.ts` holds the name, email, location, social links, photographs and pricing. Section copy
lives in `app/page.tsx`. [`PLACEHOLDERS.md`](./PLACEHOLDERS.md) lists every placeholder image and
sentence that still needs replacing before launch.

## Deploying

The app is a standard Next.js project with no environment variables. Point your host at the
repository, set the production domain, then update `site.url` in `lib/site.ts` so the canonical
URL, sitemap and structured data match.
