const base =
  "inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[48px] text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 active:scale-[0.98]";

const variants = {
  gold: "bg-gold text-ink hover:bg-ink hover:text-gold",
  dark: "bg-ink text-ivory hover:bg-clay",
  outline: "border border-ink text-ink hover:bg-ink hover:text-ivory",
  outlineLight: "border border-ivory/60 text-ivory hover:bg-gold hover:border-gold hover:text-ink",
};

export const btn = (v = "gold") => `${base} ${variants[v]}`;