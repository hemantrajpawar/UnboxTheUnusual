import Reveal from "@/components/Reveal";

export default function SectionHeading({ eyebrow, title, text, light = false, className = "" }) {
  return (
    <Reveal className={className}>
      {eyebrow && <p className={`mb-4 text-xs font-semibold uppercase tracking-[0.25em] ${light ? "text-gold" : "text-clay"}`}>{eyebrow}</p>}
      <h2 className={`text-5xl font-light leading-[1.05] md:text-7xl ${light ? "text-ivory" : "text-ink"}`}>{title}</h2>
      {text && <p className={`mt-5 max-w-xl text-lg ${light ? "text-ivory/75" : "text-ink/70"}`}>{text}</p>}
    </Reveal>
  );
}