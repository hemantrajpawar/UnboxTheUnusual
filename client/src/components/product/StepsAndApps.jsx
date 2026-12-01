import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

export default function StepsAndApps({ product }) {
  return (
    <section className="mx-auto grid max-w-[1400px] gap-16 px-5 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
      <div className="lg:col-span-7">
        <SectionHeading eyebrow="Step by step" title={product.stepsTitle} />
        <ol className="mt-10 space-y-8">
          {product.steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <li className="flex gap-6">
                <span className="font-display text-6xl italic leading-none text-gold">{i + 1}</span>
                <div><h3 className="text-3xl font-semibold text-ink">{s.title}</h3><p className="mt-1 text-ink/75">{s.text}</p></div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
      <Reveal className="lg:col-span-4 lg:col-start-9">
        <h2 className="text-4xl font-light text-ink">Where it <span className="italic">belongs</span></h2>
        <ul className="mt-6 divide-y divide-sand border-y border-sand">
          {product.applications.map((a) => <li key={a} className="py-4 text-lg text-ink">{a}</li>)}
        </ul>
        <p className="mt-4 text-sm text-ink/60">Applications as described for this product.</p>
      </Reveal>
    </section>
  );
}