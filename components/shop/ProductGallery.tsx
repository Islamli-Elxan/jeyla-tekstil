"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types";

export function ProductGallery({ images }: { images: ProductImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (images.length === 0) return null;

  const active = images[activeIndex];

  return (
    <div className="flex flex-col gap-4 md:flex-row-reverse md:gap-6">
      <div className="relative flex-1">
        <button
          onClick={() => setLightboxOpen(true)}
          className="group relative block w-full overflow-hidden bg-cream-100 aspect-[3/4]"
          aria-label="Şəkli böyüt"
        >
          <Image
            src={active.url}
            alt={active.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out-soft group-hover:scale-[1.02]"
          />
          <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center bg-white/90 text-espresso-900 opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
            <Expand className="h-4 w-4" />
          </span>
        </button>
      </div>

      <div className="flex shrink-0 flex-row gap-2 overflow-x-auto md:max-h-[600px] md:w-20 md:flex-col md:overflow-y-auto">
        {images.map((img, i) => (
          <button
            key={img.id}
            onClick={() => setActiveIndex(i)}
            className={cn(
              "relative h-20 w-20 shrink-0 overflow-hidden bg-cream-100 transition-all duration-300",
              i === activeIndex
                ? "ring-1 ring-espresso-900 ring-offset-2 ring-offset-cream-50"
                : "opacity-60 hover:opacity-100"
            )}
            aria-label={`${i + 1} nömrəli şəkli göstər`}
          >
            <Image
              src={img.url}
              alt={img.alt}
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={activeIndex}
        on={{
          view: ({ index }) => setActiveIndex(index),
        }}
        slides={images.map((img) => ({
          src: img.url,
          alt: img.alt,
        }))}
        plugins={[Zoom, Thumbnails]}
        animation={{ fade: 300 }}
        carousel={{ finite: false }}
        controller={{ closeOnBackdropClick: true }}
        styles={{
          container: { backgroundColor: "rgba(26, 20, 16, 0.95)" },
        }}
      />
    </div>
  );
}
