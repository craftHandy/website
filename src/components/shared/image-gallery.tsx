// "use client";

// import { useRef, useState } from "react";
// import Image from "next/image";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { cn } from "@/lib/utils";

// interface GalleryImage {
//   url: string;
//   alt?: string;
// }

// interface ImageGalleryProps {
//   images: GalleryImage[];
//   className?: string;
// }

// export function ImageGallery({ images, className }: ImageGalleryProps) {
//   const [selectedIndex, setSelectedIndex] = useState(0);
//   const carouselRef = useRef<HTMLDivElement>(null);
//   const hasMultiple = images.length > 1;

//   if (!images || images.length === 0) {
//     return (
//       <div className="aspect-[3/4] bg-[var(--color-surface-elevated)] border border-[var(--color-border-subtle)] rounded-sm flex items-center justify-center text-gold-muted">
//         No images available
//       </div>
//     );
//   }

//   const goTo = (index: number) => {
//     const nextIndex = (index + images.length) % images.length;
//     setSelectedIndex(nextIndex);
//     carouselRef.current?.scrollTo({
//       left: nextIndex * carouselRef.current.clientWidth,
//       behavior: "smooth",
//     });
//   };
//   const goPrev = () => goTo(selectedIndex - 1);
//   const goNext = () => goTo(selectedIndex + 1);

//   return (
//     <div
//       className={cn(
//         "mx-auto flex w-full min-w-0 max-w-[min(100%,24rem)] flex-col gap-2 sm:max-w-lg sm:gap-3",
//         className,
//       )}
//     >
//       <div className="relative aspect-[4/5] w-full max-h-[55vh] overflow-hidden border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] rounded-sm luxe-card sm:max-h-[68vh]">
//         <div
//           ref={carouselRef}
//           onScroll={(event) => {
//             const width = event.currentTarget.clientWidth;
//             if (width > 0)
//               setSelectedIndex(
//                 Math.round(event.currentTarget.scrollLeft / width),
//               );
//           }}
//           className="absolute inset-0 flex snap-x snap-mandatory touch-pan-x overflow-x-auto overflow-y-hidden scroll-smooth overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//         >
//           {images.map((image, index) => (
//             <div
//               key={`${image.url}-${index}`}
//               className="relative h-full min-w-0 flex-[0_0_100%] snap-start"
//             >
//               <Image
//                 src={image.url}
//                 alt={image.alt || ""}
//                 fill
//                 className="object-cover"
//                 sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 44vw, 40vw"
//                 priority={index === 0}
//               />
//             </div>
//           ))}
//         </div>
//         {hasMultiple && (
//           <>
//             <button
//               type="button"
//               aria-label="Previous image"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 goPrev();
//               }}
//               className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 hover:text-gold active:scale-95 sm:flex"
//             >
//               <ChevronLeft className="h-5 w-5" />
//             </button>
//             <button
//               type="button"
//               aria-label="Next image"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 goNext();
//               }}
//               className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 hover:text-gold active:scale-95 sm:flex"
//             >
//               <ChevronRight className="h-5 w-5" />
//             </button>
//             <span className="absolute bottom-3 right-3 z-10 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium tracking-wider text-white backdrop-blur-sm">
//               {selectedIndex + 1} / {images.length}
//             </span>
//           </>
//         )}
//       </div>

//       {images.length > 1 && (
//         <div className="flex gap-2 overflow-x-auto overflow-y-hidden pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//           {images.map((image, index) => (
//             <button
//               key={`${image.url}-${index}`}
//               onClick={() => goTo(index)}
//               className={cn(
//                 "relative flex-shrink-0 aspect-square h-12 w-12 overflow-hidden rounded-sm transition-all duration-200 border-2 bg-[var(--color-surface-elevated)] sm:h-16 sm:w-16",
//                 index === selectedIndex
//                   ? "border-gold opacity-100"
//                   : "border-transparent opacity-60 hover:opacity-100",
//               )}
//             >
//               <Image
//                 src={image.url}
//                 alt={image.alt || ""}
//                 fill
//                 className="object-cover"
//                 sizes="64px"
//               />
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }


"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryImage {
  url: string;
  alt?: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
  className?: string;
}

export function ImageGallery({ images, className }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const hasMultiple = images.length > 1;

  if (!images || images.length === 0) {
    return (
      <div className="aspect-[3/4] bg-[var(--color-surface-elevated)] border border-[var(--color-border-subtle)] rounded-sm flex items-center justify-center text-gold-muted">
        No images available
      </div>
    );
  }

  const goTo = (index: number) => {
    const nextIndex = (index + images.length) % images.length;

    setSelectedIndex(nextIndex);

    carouselRef.current?.scrollTo({
      left: nextIndex * carouselRef.current.clientWidth,
      behavior: "smooth",
    });
  };

  const goPrev = () => goTo(selectedIndex - 1);
  const goNext = () => goTo(selectedIndex + 1);

  return (
    <div
      className={cn(
        "mx-auto flex w-full min-w-0 max-w-[min(100%,24rem)] flex-col gap-2 sm:max-w-lg sm:gap-3",
        className
      )}
    >
      {/* Main Gallery */}
      <div className="relative w-full overflow-hidden border border-[var(--color-border-subtle)] bg-[var(--color-surface-elevated)] rounded-sm luxe-card">
        <div
          ref={carouselRef}
          onScroll={(event) => {
            const width = event.currentTarget.clientWidth;

            if (width > 0) {
              setSelectedIndex(
                Math.round(event.currentTarget.scrollLeft / width)
              );
            }
          }}
          className="flex snap-x snap-mandatory touch-pan-x overflow-x-auto overflow-y-hidden scroll-smooth overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {images.map((image, index) => (
            <div
              key={`${image.url}-${index}`}
              className="relative min-w-0 flex-[0_0_100%] snap-start"
            >
              <Image
                src={image.url}
                alt={image.alt || ""}
                width={1200}
                height={1600}
                className="block h-auto w-full object-contain"
                sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 44vw, 40vw"
                priority={index === 0}
              />
            </div>
          ))}
        </div>

        {/* Navigation */}
        {hasMultiple && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 hover:text-gold active:scale-95 sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition hover:bg-black/70 hover:text-gold active:scale-95 sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <span className="absolute bottom-3 right-3 z-10 rounded-full bg-black/50 px-2.5 py-1 text-[11px] font-medium tracking-wider text-white backdrop-blur-sm">
              {selectedIndex + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto overflow-y-hidden pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((image, index) => (
            <button
              key={`${image.url}-${index}`}
              type="button"
              aria-label={`View image ${index + 1}`}
              onClick={() => goTo(index)}
              className={cn(
                "relative flex-shrink-0 aspect-square h-12 w-12 overflow-hidden rounded-sm transition-all duration-200 border-2 bg-[var(--color-surface-elevated)] sm:h-16 sm:w-16",
                index === selectedIndex
                  ? "border-gold opacity-100"
                  : "border-transparent opacity-60 hover:opacity-100"
              )}
            >
              <Image
                src={image.url}
                alt={image.alt || ""}
                fill
                className="object-contain"
                sizes="64px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
