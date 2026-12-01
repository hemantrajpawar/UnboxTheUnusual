import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import { useCatalogue } from "@/context/CatalogueContext";
import { btn } from "@/lib/btn";

export default function Featured() {
  const { products } = useCatalogue();

  return (
    <section className="mx-auto max-w-[1050px] px-5 py-12 md:px-8 md:py-16 lg:py-20">

      {/* Section Heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Now launched"
          title={
            <>
              Featured <span className="italic">products</span>
            </>
          }
        />

        <Link to="/products" className={btn("outline")}>
          View All Products
        </Link>
      </div>

      {/* Product Grid */}
      <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
        {products.map((product) => (
          <ProductCard
            key={product.slug}
            product={product}
          />
        ))}
      </div>

    </section>
  );
}