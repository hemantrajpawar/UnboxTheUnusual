import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { useCatalogue } from "@/context/CatalogueContext";

export default function Products() {
  const { products } = useCatalogue();

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-10 lg:py-20">

      {/* Page Heading */}
      <Reveal>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-clay">
          The archive of curiosities
        </p>

        <h1 className="text-5xl font-light leading-none text-ink md:text-7xl">
          Explore Our{" "}
          <span className="italic text-clay">
            Collection
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-ink/75 md:text-lg">
          A growing collection of distinctive products,
          selected to make everyday experiences more interesting.
        </p>
      </Reveal>

      {/* Compact Product Grid */}
      <div className="mx-auto mt-10 grid max-w-[900px] grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:mt-12 lg:gap-8">
        {products.map((p) => (
          <ProductCard
            key={p.slug}
            product={p}
            className="min-w-0"
          />
        ))}
      </div>

    </div>
  );
}