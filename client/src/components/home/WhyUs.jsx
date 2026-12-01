import { Sparkles, Compass, HeartHandshake, MessageCircle, LifeBuoy } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";

const items = [
  { icon: Sparkles, title: "Carefully selected", text: "Every product is chosen with intention, not added for volume." },
  { icon: Compass, title: "Unique and practical", text: "Discoveries that are interesting and genuinely useful." },
  { icon: HeartHandshake, title: "Customer-focused", text: "Friendly assistance while you choose what suits you." },
  { icon: MessageCircle, title: "Convenient enquiries", text: "Reach us on WhatsApp, email or the contact form." },
  { icon: LifeBuoy, title: "Support, before and after", text: "We stay in touch before and after your purchase." },
];

export default function WhyUs() {
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 lg:py-32">
      <SectionHeading eyebrow="Why choose us" title={<>Curiosity, <span className="italic">with care.</span></>} />
      <div className="mt-14 grid gap-px bg-sand sm:grid-cols-2 lg:grid-cols-5">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.06} className="bg-ivory p-7">
            <it.icon className="h-7 w-7 text-gold" strokeWidth={1.4} />
            <h3 className="mt-5 text-2xl font-semibold text-ink">{it.title}</h3>
            <p className="mt-2 text-ink/70">{it.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}