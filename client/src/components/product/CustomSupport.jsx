import { ShieldCheck, PenTool } from "lucide-react";
import Reveal from "@/components/Reveal";
import EnquireButton from "@/components/EnquireButton";

export default function CustomSupport({ product }) {
    console.log("Complete product data:", JSON.stringify(product, null, 2));
  console.log("Product slug:", product.slug);
  console.log("Support value:", product.support);
  if (!product.custom && !product.support) return null;
  return (
    <section className="bg-sand">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-20 md:px-10 lg:grid-cols-2">
        {product.custom && (
          <Reveal>
            <PenTool className="h-8 w-8 text-clay" strokeWidth={1.4} />
            <h2 className="mt-4 text-4xl font-light text-ink">Custom design <span className="italic">enquiry</span></h2>
            <p className="mt-4 max-w-md text-ink/75">{product.custom}</p>
            <div className="mt-6"><EnquireButton product={{ ...product, name: `${product.name} (custom design)` }} variant="dark">Discuss a Design</EnquireButton></div>
          </Reveal>
        )}
        {product.support && (
          <Reveal delay={0.1}>
            <ShieldCheck className="h-8 w-8 text-clay" strokeWidth={1.4} />
            <h2 className="mt-4 text-4xl font-light text-ink">Warranty and <span className="italic">support</span></h2>
            <p className="mt-4 max-w-md text-ink/75">{product.support}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}