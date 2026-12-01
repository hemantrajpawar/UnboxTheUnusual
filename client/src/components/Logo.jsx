export default function Logo({ light = false }) {
  return (
    <span className="inline-flex items-center gap-3">

      {/* Logo */}
      <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold">
        <img
          src="\images\cream circle logo.png"
          alt="Unbox the Unusual Logo"
          className="absolute inset-0 h-full w-full scale-[1.15] rounded-full object-cover object-center"
          draggable="false"
        />
      </span>

      {/* Brand Name */}
      <span
        className={`font-display text-xl font-semibold leading-none tracking-wide ${
          light ? "text-ivory" : "text-ink"
        }`}
      >
        Unbox <span className="italic font-light">the</span> Unusual
      </span>

    </span>
  );
}