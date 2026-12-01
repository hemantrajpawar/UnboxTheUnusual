import { Link } from "react-router-dom";
import Reveal from "@/components/Reveal";
import RevealImage from "@/components/RevealImage";
import PromoCta from "@/components/PromoCta";
import { btn } from "@/lib/btn";


const values = ["Curiosity and discovery", "Practical usefulness", "Thoughtful product selection", "Customer satisfaction", "Continuous exploration"];

export default function About() {
  return (
    <>
      {/* About Heading */}
<section className="mx-auto max-w-[1400px] px-5 pt-12 pb-8 md:px-10 lg:pt-16">
  <Reveal>
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-clay">
      About
    </p>

    <h1 className="text-4xl font-light leading-tight text-ink md:text-6xl">
      About Unbox{" "}
      <span className="italic text-clay">the Unusual</span>
    </h1>
  </Reveal>
</section>

{/* Our Story */}
<section className="mx-auto max-w-[1400px] px-5 pb-12 md:px-10 lg:pb-16">
  <div className="grid items-center gap-6 md:grid-cols-[340px_1fr] lg:gap-12">

    <RevealImage
      src="\images\hrushi-chavhan-Hudp-ml0IeU-unsplash.jpg"
      alt="A thoughtfully curated collection of distinctive home accessories"
      className="aspect-[4/3] w-full max-w-[340px]"
      originWidth={1200}
      originHeight={900}
    />

    <Reveal className="max-w-2xl">
      <h2 className="text-3xl font-light text-ink md:text-4xl">
        Our <span className="italic">story</span>{" "}
        <span className="text-lg md:text-xl">
          started with a simple idea:
        </span>
      </h2>

      <p className="mt-4 text-base leading-relaxed text-ink/75">
        Everyday life is better with a few extraordinary discoveries
        in it. Unbox the Unusual exists to find and introduce unique,
        useful and interesting products, from home accessories to
        gadgets and decor.
      </p>

      <p className="mt-3 text-base leading-relaxed text-ink/75">
        We are not tied to a single category. The collection will
        keep evolving as we find more things worth sharing.
      </p>
    </Reveal>

  </div>
</section>
      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-2 lg:py-28">
          <Reveal><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our mission</p>
            <p className="mt-4 font-display text-4xl font-light italic leading-tight text-ivory md:text-5xl">To make discovering distinctive and practical products simple and enjoyable.</p></Reveal>
          <Reveal delay={0.1}><p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our vision</p>
            <p className="mt-4 font-display text-4xl font-light italic leading-tight text-ivory md:text-5xl">To grow into a versatile product brand offering an evolving collection across multiple everyday categories.</p></Reveal>
        </div>
      </section>
     <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 py-12 md:px-10 lg:grid-cols-12 lg:gap-12 lg:py-16">

  <Reveal className="lg:col-span-4">
    <h2 className="text-4xl font-light text-ink md:text-5xl">
      Our <span className="italic text-clay">values</span>
    </h2>

    <div className="mt-5">
      <Link to="/products" className={btn("dark")}>
        Explore Products
      </Link>
    </div>
  </Reveal>

  <ul className="divide-y divide-sand border-y border-sand lg:col-span-8">
    {values.map((v, i) => (
      <li key={v}>
        <Reveal delay={i * 0.05}>
          <div className="flex items-baseline gap-4 py-3">
            <span className="font-display text-lg italic text-gold">
              0{i + 1}
            </span>

            <span className="font-display text-xl text-ink md:text-2xl">
              {v}
            </span>
          </div>
        </Reveal>
      </li>
    ))}
  </ul>

</section>
      <PromoCta />
    </>
  );
}