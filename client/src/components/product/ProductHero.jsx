import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import EnquireButton from "@/components/EnquireButton";
import { formatPrice } from "@/lib/products";

export default function ProductHero({ product }) {
  return (
    <>
      <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 py-10 md:px-10 lg:grid-cols-12 lg:gap-12 lg:py-14">

  <div className="lg:col-span-7">
    <motion.p
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-clay"
    >
      {product.name} · {product.sub}
    </motion.p>

    <motion.h1
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9 }}
      className="text-4xl font-light leading-tight text-ink md:text-6xl"
    >
      {product.headline}
    </motion.h1>

    <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/75">
      {product.intro}
    </p>

    <p className="mt-5 font-display text-3xl text-clay">
      <span className="mr-2 font-body text-xs uppercase tracking-[0.2em] text-ink/60">
        Starting at
      </span>
      {formatPrice(product.startingPrice)}
    </p>

    <div className="mt-6">
      <EnquireButton product={product} variant="dark" />
    </div>
  </div>

  <motion.div
    initial={{ opacity: 0, scale: 1.04 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    className="relative mx-auto aspect-square w-full max-w-[440px] overflow-hidden bg-sand lg:col-span-5 lg:justify-self-end"
  >
    <Image
      src={product.image}
      alt={product.heroAlt}
      originWidth={1024}
      originHeight={1024}
      className="absolute inset-0 h-full w-full object-cover"
    />
  </motion.div>

</section>
      <section className="border-y border-sand bg-sand/50">
        <ul className="mx-auto grid max-w-[1400px] gap-6 px-5 py-10 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
          {product.features.slice(0, 4).map((f) => (
            <li key={f.title}><h3 className="text-2xl font-semibold text-ink">{f.title}</h3><p className="mt-1 text-ink/70">{f.text}</p></li>
          ))}
        </ul>
        <ul className="mx-auto flex max-w-[1400px] flex-wrap gap-x-8 gap-y-2 px-5 pb-8 md:px-10">
          {product.included.map((t) => <li key={t} className="flex items-center gap-2 text-sm text-ink/80"><Check className="h-4 w-4 text-clay" />{t}</li>)}
        </ul>
      </section>
    </>
  );
}