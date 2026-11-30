import { site } from "@/lib/site"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p className="font-display text-[15px]">{site.name}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[10.5px] tracking-[0.16em] text-muted-foreground uppercase">
          <span>© {year}</span>
          <span>{site.location}</span>
          <a
            href={`mailto:${site.email}`}
            className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  )
}
