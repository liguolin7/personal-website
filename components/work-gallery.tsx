import Image from "next/image"

import { photos } from "@/lib/site"
import { cn } from "@/lib/utils"

export function WorkGallery() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-y-12 sm:mt-16 sm:grid-cols-12 sm:gap-x-8 sm:gap-y-16 lg:gap-x-12">
      {photos.map((photo, index) => (
        <figure key={photo.src} className={cn("group", photo.className)}>
          <div className="overflow-hidden bg-muted">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={photo.sizes}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
          <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-border/70 pt-2.5">
            <span className="font-display text-[15px] tracking-[-0.01em]">
              {photo.title}
            </span>
            <span className="shrink-0 text-[10.5px] tracking-[0.16em] text-muted-foreground uppercase">
              {photo.meta}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
