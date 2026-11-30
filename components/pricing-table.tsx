import { sessions } from "@/lib/site"
import { cn } from "@/lib/utils"

const columns = [
  "Session",
  "Coverage",
  "Edited frames",
  "Delivery",
  "From",
] as const

export function PricingTable() {
  return (
    <div className="mt-12 sm:mt-14">
      <table className="hidden w-full border-collapse text-left sm:table">
        <caption className="sr-only">Sessions and starting rates</caption>
        <thead>
          <tr className="border-y border-border">
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={cn(
                  "py-3 pr-6 text-[10.5px] font-normal tracking-[0.16em] text-muted-foreground uppercase",
                  index === columns.length - 1 && "pr-0 text-right"
                )}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <tr key={session.name} className="border-b border-border/70">
              <th scope="row" className="py-7 pr-6 align-top font-normal">
                <span className="font-display text-[19px] tracking-[-0.01em]">
                  {session.name}
                </span>
                <span className="mt-1.5 block max-w-[30ch] text-[13px] leading-relaxed text-muted-foreground">
                  {session.summary}
                </span>
              </th>
              <td className="py-7 pr-6 align-top text-[13.5px] text-foreground/80">
                {session.coverage}
              </td>
              <td className="py-7 pr-6 align-top text-[13.5px] text-foreground/80">
                {session.frames}
              </td>
              <td className="py-7 pr-6 align-top text-[13.5px] text-foreground/80">
                {session.delivery}
              </td>
              <td className="py-7 text-right align-top font-display text-[19px] whitespace-nowrap">
                {session.price}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ul className="border-t border-border sm:hidden">
        {sessions.map((session) => (
          <li key={session.name} className="border-b border-border/70 py-7">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-lg tracking-[-0.01em]">
                {session.name}
              </h3>
              <span className="font-display text-lg whitespace-nowrap">
                {session.price}
              </span>
            </div>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
              {session.summary}
            </p>
            <dl className="mt-5 grid grid-cols-1 gap-y-2 text-[13px]">
              {[
                ["Coverage", session.coverage],
                ["Edited frames", session.frames],
                ["Delivery", session.delivery],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4"
                >
                  <dt className="text-[10.5px] tracking-[0.16em] text-muted-foreground uppercase">
                    {label}
                  </dt>
                  <dd className="text-right text-foreground/80">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  )
}
