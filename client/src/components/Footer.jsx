import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Instagram, MessageCircle } from "lucide-react";
import Logo from "@/components/Logo";
import { useCatalogue } from "@/context/CatalogueContext";
import { site, waLink, mailLink } from "@/lib/siteConfig";
import { btn } from "@/lib/btn";

const quick = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const { products } = useCatalogue();
  const wa = waLink();
  const linkCls = "text-ivory/75 transition-colors hover:text-gold";
  return (
    <footer className="bg-ink text-ivory">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 pt-20 md:px-10">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo light />
            <p className="mt-6 font-display text-3xl italic text-gold">{site.tagline}</p>
            <p className="mt-4 max-w-md text-ivory/75">
              A versatile product brand discovering unique, useful and thoughtfully selected products for everyday life.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className={btn("gold")}><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
              ) : (
                <Link to="/contact" className={btn("gold")}>Send an Enquiry</Link>
              )}
              <a href={mailLink()} className={btn("outlineLight")}><Mail className="h-4 w-4" /> Email Us</a>
            </div>
          </div>
          <nav className="md:col-span-2" aria-label="Quick links">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Quick Links</h3>
            <ul className="mt-5 space-y-3">{quick.map((l) => <li key={l.to}><Link to={l.to} className={linkCls}>{l.label}</Link></li>)}</ul>
          </nav>
          <nav className="md:col-span-2" aria-label="Products">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Products</h3>
            <ul className="mt-5 space-y-3">
              {products.map((p) => <li key={p.slug}><Link to={`/products/${p.slug}`} className={linkCls}>{p.name}</Link></li>)}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Contact
            </h3>

            <ul className="mt-5 space-y-4 text-ivory/75">

              {/* Email */}
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-gold" />

                <a
                  href={mailLink()}
                  className={`${linkCls} break-all text-sm`}
                >
                  {site.email}
                </a>
              </li>

              {/* Phone */}
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-gold" />

                <a
                  href={`tel:${site.phone}`}
                  className={linkCls}
                >
                  +91 74981 72947
                </a>
              </li>

              {/* Instagram */}
              {site.instagram && (
                <li className="flex items-center gap-3">
                  <Instagram className="h-4 w-4 shrink-0 text-gold" />

                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkCls}
                  >
                    {site.instagramHandle}
                  </a>
                </li>
              )}

              {/* Address */}
              {site.address && (
                <li className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />

                  <span>{site.address}</span>
                </li>
              )}

            </ul>
          </div>
        </div>
        <div className="mt-20 overflow-hidden py-3 text-center">
          <p className="gold-shimmer font-display text-[clamp(2.2rem,9vw,9rem)] font-light italic leading-none">
            Unbox the Unusual
          </p>
        </div>
        <div className="mt-10 border-t border-ivory/15 pt-6 text-sm text-ivory/60">



          <div className="mt-5 flex items-center justify-center gap-3">

            {/* Left Curved Diamond */}
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 text-[#D4AF37]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0 Q14.5 9.5 24 12 Q14.5 14.5 12 24 Q9.5 14.5 0 12 Q9.5 9.5 12 0Z" />
            </svg>

            <p className="text-center text-sm tracking-wider text-ivory/75">
              Designed &amp; Developed by{" "}
              <a
                href="https://www.oohiti.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#D4AF37] transition-colors duration-300 hover:text-[#F5D77A] hover:underline"
              >
                OOHITI
              </a>
            </p>

            {/* Right Curved Diamond */}
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 text-[#D4AF37]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 0 Q14.5 9.5 24 12 Q14.5 14.5 12 24 Q9.5 14.5 0 12 Q9.5 9.5 12 0Z" />
            </svg>

          </div>
        </div>
      </div>
    </footer>
  );
}