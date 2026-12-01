import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";

// The frame is `relative` and the image fills it absolutely, so the picture can
// never collapse to zero height or be clipped by the entrance animation.
export default function RevealImage({ src, alt, className = "", delay = 0, fittingType = "fill", originWidth, originHeight }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        <Image
          src={src}
          alt={alt}
          fittingType={fittingType}
          originWidth={originWidth}
          originHeight={originHeight}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>
    </div>
  );
}