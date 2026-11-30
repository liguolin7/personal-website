# Placeholder content

Everything below is here so the site can be reviewed with real photographs in place. None of it is
your work, your name, or your prices — replace it before the site goes live.

All copy, photographs and rates are defined in two files:

- `lib/site.ts` — identity, photographs, subjects, pricing
- `app/page.tsx` — the longer passages of copy

## Photographs

Placeholder photographs are saved in `public/work/`. They were downloaded from
[picsum.photos](https://picsum.photos), which serves Unsplash photographs, at the exact sizes the
layout uses — nothing is fetched from the network at runtime.

| Where it appears | `lib/site.ts` key | File | Original source | Subject |
| --- | --- | --- | --- | --- |
| Hero image, top of page | `heroImage` | `public/work/hero-coast.jpg` | `picsum.photos/id/44/1600/900` | Hazy coastline |
| Work 1 — "Late light, Yamanashi" | `photos[0]` | `public/work/late-light.jpg` | `picsum.photos/id/65/900/1125` | Backlit portrait |
| Work 2 — "Night market, Lisbon" | `photos[1]` | `public/work/night-market.jpg` | `picsum.photos/id/195/900/1125` | Market street at dusk |
| Work 3 — "Two on the bay" | `photos[2]` | `public/work/two-on-the-bay.jpg` | `picsum.photos/id/129/1200/800` | Couple on a bench |
| Work 4 — "Path through pines" | `photos[3]` | `public/work/path-through-pines.jpg` | `picsum.photos/id/190/1200/800` | Forest path |
| Work 5 — "Crossing, Market Street" | `photos[4]` | `public/work/crossing.jpg` | `picsum.photos/id/22/1200/800` | Street crossing |
| Work 6 — "Winter sea, Hokkaido" | `photos[5]` | `public/work/winter-sea.jpg` | `picsum.photos/id/51/1200/800` | Black and white sea |
| Introduction portrait | `aboutImage` | `public/work/on-assignment.jpg` | `picsum.photos/id/177/900/1200` | Hiker on a ridge |

These are other people's photographs. Use them to judge the layout, then replace every one before
the site goes public.

### Replacing a photograph

1. Export your own file and drop it into `public/work/`, overwriting the existing name — or add a new
   name and point `src` at it, for example `/work/yamanashi-01.jpg`.
2. Set `width` and `height` in `lib/site.ts` to the file's real pixel dimensions so the layout keeps
   its ratio.
3. Rewrite `alt` (a description of the picture, not the title), plus `title` and `meta` (category and
   year).
4. Repeat for `heroImage` and `aboutImage`.

The grid in `components/work-gallery.tsx` is driven by the `className` field on each photo
(`sm:col-span-*`, `sm:mt-*`). Adding or removing photos only needs matching spans to keep the
rhythm.

## Identity and contact

| Item | Current placeholder | Where |
| --- | --- | --- |
| Photographer name | Mira Sato | `site.name` in `lib/site.ts` |
| Email | hello@mirasato.com | `site.email` in `lib/site.ts` (header, contact, footer, structured data) |
| Location | Kyoto, Japan | `site.location` in `lib/site.ts` |
| Availability | Commissions open for 2026 | `site.availability` in `lib/site.ts` |
| Social links | instagram.com, behance.net (home pages) | `site.socials` in `lib/site.ts` |
| Site URL | https://mirasato.example | `site.url` in `lib/site.ts` (canonical URL, `robots.ts`, `sitemap.ts`) |

`site.url` must match the real domain at launch, otherwise the canonical link, sitemap and
structured data all point at the placeholder domain.

## Copy

| Section | What to rewrite | Where |
| --- | --- | --- |
| Hero headline and paragraph | "Quiet pictures, made slowly." | `app/page.tsx`, first section |
| Work intro | "Six photographs, three years." and the note beside it | `app/page.tsx`, `#work` |
| Introduction | Two paragraphs, "What I shoot" list, the Kyoto line | `app/page.tsx`, `#about`; list is `subjects` in `lib/site.ts` |
| Rates intro and footnote | Deposit, tax, travel terms | `app/page.tsx`, `#rates` |
| Contact | Invitation to write, response time, studio/availability labels | `app/page.tsx`, `#contact` |
| Page title and description | Default title, description, keywords | `app/layout.tsx` |

## Pricing

`sessions` in `lib/site.ts` holds four rows: name, summary, coverage, edited frames, delivery and
starting price. Prices are in EUR. Edit or remove rows freely — the table and the mobile list both
render from the same array.

## Other assets

- **Favicon** — `app/icon.svg` is a simple monogram mark made for this layout. Replace it with your own
  icon, or add `app/icon.png` (512×512) for richer detail.
- **Social preview image** — none yet. Add `app/opengraph-image.jpg` (1200×630) and Next.js will
  attach it to the metadata automatically.
- **Fonts** — Newsreader (display) and Inter (text), loaded in `app/layout.tsx` through
  `next/font/google`. Swap the two imports if you prefer different typefaces; the CSS variables
  `--font-newsreader` and `--font-inter` are mapped in `app/globals.css`.
- **Colour** — the warm paper palette is defined as design tokens at the top of `app/globals.css`,
  with a matching dark theme. The template's `d` key toggles the dark theme.
