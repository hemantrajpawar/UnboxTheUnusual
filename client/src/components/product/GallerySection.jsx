import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import RevealImage from "@/components/RevealImage";

export default function GallerySection({ product }) {
  const galleryRef = useRef(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateButtons = () => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    setCanScrollLeft(gallery.scrollLeft > 2);

    setCanScrollRight(
      gallery.scrollLeft + gallery.clientWidth <
        gallery.scrollWidth - 2
    );
  };

  useEffect(() => {
    updateButtons();

    const gallery = galleryRef.current;
    if (!gallery) return;

    const observer = new ResizeObserver(updateButtons);
    observer.observe(gallery);

    return () => observer.disconnect();
  }, [product.gallery]);

  const scrollGallery = (direction) => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const figure = gallery.querySelector("figure");
    if (!figure) return;

    const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;
    const scrollAmount = figure.getBoundingClientRect().width + gap;

    gallery.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-ink">

      {/* Gallery Heading */}
      <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-8 md:px-10 lg:pt-16">
        <SectionHeading
          light
          eyebrow="Gallery"
          title={
            <span className="text-gold">
              {product.galleryTitle}
            </span>
          }
          text={product.galleryText}
        />
      </div>

      {/* Gallery Carousel */}
      <div className="mx-auto max-w-[1200px] px-3 pb-12 md:px-6 lg:pb-16">

        <div className="grid grid-cols-[36px_minmax(0,1fr)_36px] items-center gap-2 md:grid-cols-[44px_minmax(0,1fr)_44px] md:gap-4">

          {/* Left Navigation Button */}
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => scrollGallery("left")}
            disabled={!canScrollLeft}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold transition-all duration-300 hover:bg-gold hover:text-ink disabled:cursor-default disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-gold md:h-11 md:w-11"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Scrollable Images */}
          <div
            ref={galleryRef}
            onScroll={updateButtons}
            className="flex min-w-0 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6"
          >
            {product.gallery.map((g, i) => (
              <figure
                key={g.src}
                className="w-[90%] max-w-[440px] shrink-0 snap-start first:ml-auto last:mr-auto sm:w-[48%]"
              >
                <RevealImage
                  src={g.src}
                  alt={g.alt}
                  delay={i * 0.1}
                  className="aspect-[4/3] w-full"
                  originWidth={g.w}
                  originHeight={g.h}
                />

                <figcaption className="mt-3 text-center font-display text-lg italic text-ivory md:text-xl">
                  {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Right Navigation Button */}
          <button
            type="button"
            aria-label="Next image"
            onClick={() => scrollGallery("right")}
            disabled={!canScrollRight}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold transition-all duration-300 hover:bg-gold hover:text-ink disabled:cursor-default disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-gold md:h-11 md:w-11"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

        </div>
      </div>
    </section>
  );
}