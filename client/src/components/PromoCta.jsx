import { Link } from "react-router-dom";
import { Image } from "@/components/ui/image";
import Reveal from "@/components/Reveal";
import { btn } from "@/lib/btn";

export default function PromoCta() {
  return (
    <section className="relative isolate overflow-hidden bg-ink">

      {/* Background Image */}
      <Image
        src="/images/Warm Minimalist Shelf Still Life.png"
        alt=""
        originWidth={1536}
        originHeight={1024}
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      {/* Black Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/65" />

      {/* Content */}
      <div className="relative mx-auto max-w-[1400px] px-5 py-28 text-center md:px-10 lg:py-40">
        <Reveal>
          <h2 className="mx-auto max-w-4xl text-5xl font-light leading-[1.05] text-gold md:text-8xl">
            Something Different.{" "}
            <span className="italic">Something Extraordinary.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg text-ivory/85">
            Explore the collection, or tell us what you are looking for.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/products" className={btn("gold")}>
              Explore the Collection
            </Link>

            <Link to="/contact" className={btn("outlineLight")}>
              Contact Us
            </Link>
          </div>
        </Reveal>
      </div>

    </section>
  );
}