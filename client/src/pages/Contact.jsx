import { useSearchParams } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { useCatalogue } from "@/context/CatalogueContext";
import { site, waLink, mailLink } from "@/lib/siteConfig";


function Item({ icon: Icon, label, children }) {
  return (
    <li className="flex items-start gap-4">
      <Icon className="mt-1 h-5 w-5 text-gold" />
      <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-clay">{label}</p><div className="mt-1 text-lg text-ink">{children}</div></div>
    </li>
  );
}

export default function Contact() {
  const { products, loading } = useCatalogue();
  const [search] = useSearchParams();
  const product = search.get("product");
  const match = products.find((p) => p.slug === product);
  const wa = waLink();
  return (
    <div className="mx-auto grid max-w-[1400px] gap-16 px-5 py-16 md:px-10 lg:grid-cols-12 lg:py-24">
      <Reveal className="lg:col-span-5">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-clay">Direct connection</p>
        <h1 className="text-6xl font-light leading-none text-ink md:text-8xl">Let us <span className="italic text-clay">talk.</span></h1>
        <p className="mt-6 max-w-md text-lg text-ink/75">Questions about a product, a custom design or anything else? Send us a note and we will get back to you.</p>
        <ul className="mt-10 space-y-6">
          <Item icon={Mail} label="Email"><a href={mailLink()} className="hover:text-clay">{site.email}</a></Item>
          {wa && <Item icon={MessageCircle} label="WhatsApp"><a href={wa} target="_blank" rel="noopener noreferrer" className="hover:text-clay">Chat with us</a></Item>}
          {site.phone && <Item icon={Phone} label="Phone"><a href={`tel:${site.phone}`} className="hover:text-clay">{site.phone}</a></Item>}
          {site.instagram && <Item icon={Instagram} label="Instagram"><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-clay">{site.instagramHandle}</a></Item>}
          {site.address && <Item icon={MapPin} label="Address">{site.address}</Item>}
        </ul>
      </Reveal>
      <Reveal delay={0.1} className="bg-sand/50 p-6 md:p-12 lg:col-span-7">
        {product && loading ? <p role="status">Loading selected product…</p> : <ContactForm key={match?.name || "general"} defaultProduct={match?.name || ""} />}
      </Reveal>
    </div>
  );
}