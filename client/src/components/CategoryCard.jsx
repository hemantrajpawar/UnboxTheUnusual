import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { Image } from "@/components/ui/image";

export default function CategoryCard({ category, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-3%", "3%"]);
  const body = (
    <div ref={ref} className={`group relative overflow-hidden bg-ink ${className}`}>
      <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[4%]">
        <Image src={category.image} alt={category.name} originWidth={1024} originHeight={1024} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-3xl font-medium text-ivory">{category.name}</h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          {category.available ? "Explore now" : "Coming soon"}
        </p>
      </div>
    </div>
  );
  return category.available ? <Link to="/products" aria-label={`${category.name} products`}>{body}</Link> : body;
}