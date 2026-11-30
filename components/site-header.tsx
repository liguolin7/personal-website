"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { navigation, site } from "@/lib/site"

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between px-6 sm:h-[72px] sm:px-10">
        <Link href="/" className="flex items-baseline gap-3">
          <span className="font-display text-[17px] leading-none tracking-[-0.01em]">
            {site.name}
          </span>
          <span className="hidden text-[10px] tracking-[0.2em] text-muted-foreground uppercase sm:inline">
            {site.role}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] text-foreground/75 underline-offset-[6px] transition-colors hover:text-foreground hover:underline hover:decoration-border"
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="border border-border px-3 py-1.5 text-[10.5px] tracking-[0.18em] uppercase transition-colors hover:border-foreground/40 hover:bg-secondary"
          >
            Email
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="-mr-2 flex size-10 items-center justify-center text-foreground md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            className="size-5"
          >
            {open ? (
              <>
                <path d="M5 5l14 14" />
                <path d="M19 5L5 19" />
              </>
            ) : (
              <>
                <path d="M3.5 8h17" />
                <path d="M3.5 16h17" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="border-t border-border/70 bg-background md:hidden"
      >
        <nav
          aria-label="Mobile"
          className="mx-auto w-full max-w-[1180px] px-6 py-4"
        >
          <ul className="flex flex-col">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between border-b border-border/60 py-3.5 font-display text-lg"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${site.email}`}
                onClick={() => setOpen(false)}
                className="flex items-baseline justify-between py-3.5 font-display text-lg"
              >
                Email
                <span className="text-[11px] tracking-[0.06em] text-muted-foreground">
                  {site.email}
                </span>
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
