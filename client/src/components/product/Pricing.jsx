import { Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import EnquireButton from "@/components/EnquireButton";
import { formatPrice } from "@/lib/products";

export default function Pricing({ product }) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 lg:py-28" id="pricing">
      <SectionHeading eyebrow={`Available ${product.variantLabel.toLowerCase()}`} title={<>Choose your <span className="italic">{product.variantLabel === "Packs" ? "pack" : "variant"}</span></>}
        text="Listed prices include accessories." />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {product.variants.map((v, i) => (
          <Reveal key={v.name} delay={i * 0.08}>
            <div className="flex h-full flex-col border border-sand bg-sand/40 p-8 transition-colors duration-300 hover:border-gold hover:bg-sand">
              <h3 className="text-4xl font-semibold text-ink">{v.name}</h3>
              <p className="mt-1 text-sm uppercase tracking-[0.15em] text-clay">{v.qty || v.note}</p>
              {v.points?.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {v.points.map((p) => <li key={p} className="flex gap-2 text-ink/80"><Check className="mt-1 h-4 w-4 shrink-0 text-clay" />{p}</li>)}
                </ul>
              )}
              <p className="mt-auto pt-8 font-display text-5xl text-ink">{formatPrice(v.price)}</p>
              <EnquireButton product={{ ...product, name: `${product.name} (${v.name})` }} variant="outline" className="mt-5" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}