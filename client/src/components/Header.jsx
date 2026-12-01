import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "@/components/Logo";
import { btn } from "@/lib/btn";
import { waLink } from "@/lib/siteConfig";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];


function WhatsAppIcon({ className = "" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.967-.94 1.164-.173.199-.347.224-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51h-.57c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479s1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 0C5.495 0 .16 5.335.16 11.89c0 2.097.548 4.144 1.588 5.948L.06 24l6.305-1.654a11.89 11.89 0 005.68 1.447h.005c6.554 0 11.89-5.335 11.89-11.89A11.89 11.89 0 0012.05 0zm0 21.783h-.004a9.87 9.87 0 01-5.032-1.378l-.361-.214-3.741.981.998-3.647-.235-.374a9.86 9.86 0 01-1.51-5.261c0-5.452 4.435-9.887 9.89-9.887a9.89 9.89 0 019.88 9.894c-.002 5.452-4.437 9.886-9.885 9.886" />
    </svg>
  );
}


export default function Header() {
  const [open, setOpen] = useState(false);
  const wa = waLink();
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-sand bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-10">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Unbox the Unusual home"><Logo /></Link>
        <nav className="hidden items-center gap-10 md:flex" aria-label="Main">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"}
              className={({ isActive }) => `group relative text-xs font-semibold uppercase tracking-[0.2em] ${isActive ? "text-clay" : "text-ink"}`}>
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">

          {/* WhatsApp Button */}
          {wa && (
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              title="Chat with us on WhatsApp"
              aria-label="Chat with us on WhatsApp"
              className="group flex h-12 w-12 items-center justify-center
                 border border-gold text-clay
                 transition-all duration-300
                 hover:border-ink hover:bg-ink hover:text-gold
                 active:scale-95"
            >
              <WhatsAppIcon
                className="h-6 w-6 transition-transform duration-300
                   group-hover:scale-110"
              />
            </a>
          )}

          {/* Enquire Button */}
          <Link
            to="/contact"
            className={`${btn("dark")} hidden md:inline-flex !py-2.5`}
          >
            Enquire
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="grid h-11 w-11 place-items-center md:hidden"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>

        </div>

      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col bg-ink px-6 py-6 md:hidden">
            <div className="flex items-center justify-between">
              <Logo light />
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center text-ivory"><X className="h-6 w-6" /></button>
            </div>
            <nav className="mt-16 flex flex-1 flex-col gap-6" aria-label="Mobile">
              {links.map((l, i) => (
                <motion.div key={l.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.08 }}>
                  <Link to={l.to} onClick={() => setOpen(false)} className="font-display text-5xl italic text-gold">{l.label}</Link>
                </motion.div>
              ))}
            </nav>
            <Link to="/contact" onClick={() => setOpen(false)} className={btn("gold")}>Enquire Now</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}