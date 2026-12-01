import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import EnquireButton from "@/components/EnquireButton";
import { btn } from "@/lib/btn";

const words = ["Home", "Tech", "Auto", "Decor", "Lifestyle"];

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative overflow-hidden xl:z-10 xl:overflow-visible">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 pb-16 pt-12 md:px-10 lg:grid-cols-12 lg:pb-24 lg:pt-20">
        <div className="relative lg:col-span-7">
          <p
            aria-hidden="true"
            className="
    pointer-events-none absolute -left-4 top-0 -bottom-[216px]
    z-20 hidden select-none whitespace-nowrap
    font-display text-[5.5rem] font-light uppercase
    italic tracking-widest
    bg-gradient-to-b
    from-sand from-[calc(100%_-_120px)]
    to-ivory to-[calc(100%_-_120px)]
    bg-clip-text text-transparent
    [writing-mode:vertical-rl]
    xl:block
  "
          >
            The Unusual
          </p>
          <div className="xl:pl-36">
            {/* <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-clay">
              <span className="h-px w-10 bg-gold" /> Curated for
              <span className="relative inline-block h-5 w-24 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span key={words[i]} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }} className="absolute left-0 text-ink">{words[i]}</motion.span>
                </AnimatePresence>
              </span>
            </motion.p> */}
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-6xl font-light leading-[0.95] text-ink sm:text-7xl lg:text-[6rem]">
              Discover the <span className="italic text-clay">Extraordinary.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 max-w-lg text-lg text-ink/75">
              Unbox the Unusual brings together unique, useful and thoughtfully selected products for everyday life, from home and kitchen to gadgets, decor and beyond.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="mt-10 flex flex-wrap gap-4">
              <Link to="/products" className={btn("dark")}>Explore Products</Link>
              <Link to="/contact" className={btn("outline")}>Get in Touch</Link>
            </motion.div>
          </div>
        </div>
        <div className="relative lg:col-span-5">

  {/* Large Image — Top-right rounded */}
  <motion.div
    initial={{ opacity: 0, scale: 1.04 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    }}
    className="relative aspect-square w-[82%] overflow-hidden rounded-tr-[60px] bg-sand lg:ml-auto"
  >
    <Image
      src="/images/desk-gadget.png"
      alt="A minimalist desk with a single curious gadget and a cup of coffee"
      originWidth={1024}
      originHeight={1024}
      className="absolute inset-0 h-full w-full object-cover"
    />
  </motion.div>

  {/* Small Image — Top-left and bottom-right rounded */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.9, duration: 1 }}
    className="absolute -bottom-6 left-0 aspect-square w-[46%] overflow-hidden rounded-tl-[40px] rounded-br-[40px] border-8 border-ivory bg-ink"
  >
    <Image
      src="/images/solar-mandala-night.png"
      alt="Solar mandala lamp projecting colourful patterns"
      originWidth={1024}
      originHeight={1024}
      className="absolute inset-0 h-full w-full object-cover"
    />
  </motion.div>

</div>
      </div>
    </section>
  );
}