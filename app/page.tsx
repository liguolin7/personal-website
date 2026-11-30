import Image from "next/image"

import { PricingTable } from "@/components/pricing-table"
import { WorkGallery } from "@/components/work-gallery"
import { aboutImage, heroImage, site, subjects } from "@/lib/site"

export default function Page() {
  return (
    <>
      <section className="pt-14 sm:pt-20 lg:pt-24">
        <div className="mx-auto w-full max-w-[1180px] px-6 sm:px-10">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <p className="eyebrow">Photographer — {site.location}</p>
            <p className="eyebrow">{site.availability}</p>
          </div>

          <h1 className="mt-8 max-w-[20ch] font-display text-[clamp(2.6rem,8vw,5.5rem)] leading-[0.94] tracking-[-0.02em] text-balance sm:mt-10">
            Quiet pictures, made slowly.
          </h1>

          <div className="mt-10 grid gap-8 border-t border-border/70 pt-8 sm:mt-12 sm:grid-cols-12 sm:pt-10">
            <p className="max-w-[46ch] text-[15px] leading-[1.75] text-muted-foreground sm:col-span-7 sm:text-base">
              I’m Mira. I photograph people, and the places that hold them —
              portraits, couples, and long-form documentary work, made in
              whatever light the day gives.
            </p>
            <div className="sm:col-span-4 sm:col-start-9 sm:justify-self-end">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase"
              >
                Selected work
                <span
                  aria-hidden="true"
                  className="inline-block h-px w-8 bg-border transition-all duration-500 group-hover:w-12 group-hover:bg-foreground motion-reduce:transition-none"
                />
              </a>
            </div>
          </div>
        </div>

        <figure className="mx-auto mt-12 w-full max-w-[1500px] sm:mt-16 sm:px-10">
          <div className="overflow-hidden bg-muted">
            <Image
              src={heroImage.src}
              alt={heroImage.alt}
              width={heroImage.width}
              height={heroImage.height}
              sizes="(min-width: 1500px) 1420px, 100vw"
              priority
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mx-auto mt-3 flex max-w-[1180px] items-baseline justify-between gap-4 px-6 sm:px-0">
            <span className="eyebrow">{heroImage.caption}</span>
            <span className="eyebrow">{heroImage.meta}</span>
          </figcaption>
        </figure>
      </section>

      <section
        id="work"
        aria-labelledby="work-title"
        className="mt-20 scroll-mt-20 border-t border-border/70 sm:mt-28 sm:scroll-mt-24"
      >
        <div className="mx-auto w-full max-w-[1180px] px-6 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">01 — Selected work</p>
              <h2
                id="work-title"
                className="mt-5 max-w-[24ch] font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.02] tracking-[-0.015em]"
              >
                Six photographs, three years.
              </h2>
            </div>
            <p className="max-w-[30ch] text-[13px] leading-relaxed text-muted-foreground sm:pb-2 sm:text-right">
              A small edit, mostly quiet. The larger archive is available on
              request.
            </p>
          </div>

          <WorkGallery />
        </div>
      </section>

      <section
        id="about"
        aria-labelledby="about-title"
        className="scroll-mt-20 border-t border-border/70 bg-muted/50 sm:scroll-mt-24"
      >
        <div className="mx-auto grid w-full max-w-[1180px] gap-12 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-12 lg:gap-16 lg:py-32">
          <figure className="lg:col-span-5">
            <div className="overflow-hidden bg-background">
              <Image
                src={aboutImage.src}
                alt={aboutImage.alt}
                width={aboutImage.width}
                height={aboutImage.height}
                sizes="(min-width: 1024px) 440px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-border/70 pt-2.5">
              <span className="eyebrow">{aboutImage.caption}</span>
              <span className="hidden eyebrow sm:inline">Medium format</span>
            </figcaption>
          </figure>

          <div className="lg:col-span-6 lg:col-start-7">
            <p className="eyebrow">02 — Introduction</p>
            <h2
              id="about-title"
              className="mt-5 max-w-[28ch] font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.05] tracking-[-0.015em]"
            >
              I photograph people the way they actually are.
            </h2>

            <div className="mt-7 max-w-[52ch] space-y-5 text-[15px] leading-[1.8] text-muted-foreground sm:text-base">
              <p>
                I’ve been making photographs for twelve years: first as a
                darkroom assistant in Osaka, then on my own. Most of it happens
                in available light — a window in someone’s home, the hour before
                a wedding, a street after the shops close.
              </p>
              <p>
                I work quietly and give very little direction. You get a small,
                carefully edited set instead of eight hundred frames you never
                open. If the job means disappearing into the room, that is the
                part I am good at.
              </p>
            </div>

            <div className="mt-12">
              <h3 className="eyebrow">What I shoot</h3>
              <dl className="mt-4 border-t border-border/70">
                {subjects.map((subject) => (
                  <div
                    key={subject.label}
                    className="flex flex-col gap-1 border-b border-border/70 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <dt className="font-display text-[17px] tracking-[-0.01em]">
                      {subject.label}
                    </dt>
                    <dd className="text-[13px] text-muted-foreground sm:text-right">
                      {subject.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="mt-8 text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
              Based in Kyoto · Working worldwide
            </p>
          </div>
        </div>
      </section>

      <section
        id="rates"
        aria-labelledby="rates-title"
        className="scroll-mt-20 border-t border-border/70 sm:scroll-mt-24"
      >
        <div className="mx-auto w-full max-w-[1180px] px-6 py-20 sm:px-10 sm:py-28">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">03 — Sessions &amp; rates</p>
              <h2
                id="rates-title"
                className="mt-5 font-display text-[clamp(1.9rem,4vw,3rem)] leading-[1.02] tracking-[-0.015em]"
              >
                What a session costs.
              </h2>
            </div>
            <p className="max-w-[38ch] text-[13px] leading-relaxed text-muted-foreground sm:pb-2 sm:text-right">
              Four starting points. The final quote follows a short conversation
              about hours, travel, and how the photographs will be used.
            </p>
          </div>

          <PricingTable />

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[62ch] text-[12.5px] leading-relaxed text-muted-foreground">
              Rates are in EUR and exclude travel outside Kyoto, prints, albums
              and licensing. A 30% deposit holds the date.
            </p>
            <a
              href={`mailto:${site.email}?subject=Session%20enquiry`}
              className="shrink-0 text-[11px] tracking-[0.18em] uppercase underline-offset-[6px] hover:underline hover:decoration-border"
            >
              Not sure which fits? Write to me
            </a>
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-20 bg-foreground text-background sm:scroll-mt-24"
      >
        <div className="mx-auto w-full max-w-[1180px] px-6 py-20 sm:px-10 sm:py-28 lg:py-32">
          <p className="text-[11px] tracking-[0.2em] text-background/60 uppercase">
            04 — Contact
          </p>
          <h2
            id="contact-title"
            className="mt-6 max-w-[26ch] font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] tracking-[-0.02em]"
          >
            Tell me what you want to remember.
          </h2>
          <p className="mt-6 max-w-[48ch] text-[15px] leading-[1.8] text-background/70 sm:text-base">
            Send the date, the place, and two or three photographs you keep
            coming back to. I answer every note within two working days.
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-10 inline-block font-display text-[clamp(1.6rem,5vw,3.6rem)] leading-none tracking-[-0.02em] break-all underline decoration-background/25 decoration-1 underline-offset-[14px] transition-colors hover:decoration-background"
          >
            {site.email}
          </a>

          <div className="mt-16 grid gap-8 border-t border-background/15 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-[10.5px] tracking-[0.18em] text-background/70 uppercase">
                Studio
              </p>
              <p className="mt-2 text-[14px]">{site.location}</p>
            </div>
            <div>
              <p className="text-[10.5px] tracking-[0.18em] text-background/70 uppercase">
                Availability
              </p>
              <p className="mt-2 text-[14px]">{site.availability}</p>
            </div>
            <div>
              <p className="text-[10.5px] tracking-[0.18em] text-background/70 uppercase">
                Elsewhere
              </p>
              <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[14px]">
                {site.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      rel="noreferrer"
                      target="_blank"
                      className="underline-offset-4 hover:underline hover:decoration-background/40"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
