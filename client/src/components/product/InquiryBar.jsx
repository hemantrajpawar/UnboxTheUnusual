import EnquireButton from "@/components/EnquireButton";
import { formatPrice } from "@/lib/products";

export default function InquiryBar({ product }) {
  return (
    <div className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-2xl items-center justify-between gap-3 border border-ivory/20 bg-ink/80 px-4 py-2.5 backdrop-blur-md md:bottom-5">
      <div className="min-w-0">
        <p className="truncate font-display text-xl text-ivory">{product.name}</p>
        <p className="text-xs text-ivory/70">From {formatPrice(product.startingPrice)}</p>
      </div>
      <EnquireButton product={product} variant="gold" className="!px-5 !py-2.5">Enquire</EnquireButton>
    </div>
  );
}