import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import EnquireButton from '@/components/EnquireButton';
export default function Faq({ product }) {
  const [open, setOpen] = useState(null);
  return <section className="mx-auto max-w-4xl px-5 py-20 pb-36 md:px-10 lg:py-28 lg:pb-40">
    <SectionHeading eyebrow="FAQ" title={<>Good <span className="italic">questions</span></>}/>
    <div className="mt-10 divide-y divide-sand border-b border-sand">{product.faqs.map((f,i) => <div key={f.q}>
      <h3><button type="button" aria-expanded={open===i} aria-controls={`faq-${i}`} onClick={()=>setOpen(open===i?null:i)} className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-2xl text-ink">{f.q}<ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${open===i?'rotate-180':''}`}/></button></h3>
      <div id={`faq-${i}`} hidden={open!==i} className="pb-4 text-base text-ink/75">{f.a}</div>
    </div>)}</div><div className="mt-10"><EnquireButton product={product} variant="dark">Still curious? Enquire</EnquireButton></div>
  </section>;
}
