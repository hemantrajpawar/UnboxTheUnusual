import Reveal from "@/components/Reveal";
import RevealImage from "@/components/RevealImage";

export default function Intro() {
  return (
    <section className="bg-sand">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-20 md:px-10 lg:grid-cols-12 lg:py-32">
        <RevealImage src="/images/gift-box.png" alt="An open gift box glowing with warm golden light" className="aspect-[3/2] lg:col-span-6" originWidth={1536} originHeight={1024} />
        <Reveal className="lg:col-span-5 lg:col-start-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-clay">Who we are</p>
          <h2 className="text-4xl font-light leading-tight text-ink md:text-6xl">
            Everyday life deserves <span className="italic">extraordinary</span> discoveries.
          </h2>
          <p className="mt-6 text-lg text-ink/75">
            From thoughtful home accessories to innovative gadgets and distinctive decor, we bring together products that add something special to your everyday experiences.
          </p>
        </Reveal>
      </div>
    </section>
  );
}