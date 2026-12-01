import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CategoryCard from "@/components/CategoryCard";
import { useCatalogue } from "@/context/CatalogueContext";

export default function Categories() {
  const { categories } = useCatalogue();

  return (
    <section className="bg-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 lg:py-32">

        <SectionHeading
          light
          eyebrow="The road ahead"
          title={
            <>
              Explore <span className="italic text-gold">categories</span>
            </>
          }
          text="Unbox the Unusual is growing across everyday categories. Lighting is open today, the others are coming as we discover more."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal
              key={c.name}
              delay={(i % 3) * 0.08}
              className={i % 3 === 1 ? "lg:mt-12" : ""}
            >
              {/* Floating animation wrapper */}
              <div className="category-float">
                <div
                  className="category-float-motion"
                  style={{
                    animationDelay: `${-(i * 1.2)}s`,
                    animationDuration: `${5.5 + (i % 3) * 0.5}s`,
                  }}
                >
                  <CategoryCard
                    category={c}
                    className="aspect-square"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}