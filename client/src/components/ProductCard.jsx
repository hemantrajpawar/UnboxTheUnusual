import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import RevealImage from "@/components/RevealImage";
import EnquireButton from "@/components/EnquireButton";
import { formatPrice } from "@/lib/products";
import { btn } from "@/lib/btn";

export default function ProductCard({ product, className = "" }) {
  const options = product.variants.map((v) => v.name).join(" · ");

  return (
    <Reveal className={`h-full ${className}`}>
     <article className="group flex h-full flex-col bg-sand p-3 transition-all duration-500 hover:-translate-y-1 hover:bg-[#e0cdb4]">

        {/* Product Image */}
        <Link to={`/products/${product.slug}`} className="block">
          <RevealImage
            src={product.image}
            alt={product.heroAlt}
            className="aspect-[4/3]"
            originWidth={1024}
            originHeight={1024}
          />
        </Link>

        {/* Product Information */}
        <div className="flex flex-1 flex-col px-1 pb-1 pt-3">

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-clay">
            {product.category}
          </p>

         <h3 className="mt-1.5 text-2xl font-medium leading-tight text-ink">
            {product.name}
          </h3>

          <p className="mt-2 text-[13px] leading-relaxed text-ink/75">
            {product.short}
          </p>

          <p className="mt-2 text-xs leading-relaxed text-ink/70">
            {product.variantLabel}: {options}
          </p>

          {/* Price and Buttons */}
          <div className="mt-auto pt-4">

            <p className="font-display text-2xl text-clay">
              <span className="mr-2 font-body text-[10px] uppercase tracking-[0.2em] text-ink/60">
                Starting at
              </span>
              {formatPrice(product.startingPrice)}
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              <Link
                to={`/products/${product.slug}`}
                className={`${btn("dark")} flex-1`}
              >
                View Details
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <EnquireButton
                product={product}
                variant="outline"
                className="flex-1"
              />
            </div>

          </div>
        </div>
      </article>
    </Reveal>
  );
}