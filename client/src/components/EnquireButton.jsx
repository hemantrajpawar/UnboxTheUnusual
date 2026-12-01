import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { waLink, productMessage, defaultMessage } from "@/lib/siteConfig";
import { btn } from "@/lib/btn";

// Opens WhatsApp when a number is configured, otherwise the contact form.
export default function EnquireButton({ product, variant = "gold", className = "", children = "Enquire Now" }) {
  const cls = `${btn(variant)} ${className}`;
  const href = waLink(product ? productMessage(product.name) : defaultMessage);
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        <MessageCircle className="h-4 w-4" /> {children}
      </a>
    );
  }
  return (
    <Link to={product ? `/contact?product=${encodeURIComponent(product.slug)}` : "/contact"} className={cls}>
      {children}
    </Link>
  );
}