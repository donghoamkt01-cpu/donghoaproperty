"use client";

import Container from "@/components/ui/Container";
import { Img } from "@/components/ui/Img";
import { m, Variants } from "framer-motion";
import Link from "next/link";
import { useMemo, useState } from "react";

type ProductItem = {
  _id: string;
  title?: string;
  coverImage?: any;
  description?: string;
  metadata?: { slug?: { current?: string } };
  category?: { _id?: string; title?: string };
};

type CategoryItem = {
  _id: string;
  title?: string;
};

type Props = {
  locale: string;
  products: ProductItem[];
  categories: CategoryItem[];
};

export default function ProjectsClient({ locale, products, categories }: Props) {
  const filters = useMemo(() => ["Tất cả", ...categories.map((item) => item.title).filter((value): value is string => Boolean(value))], [categories]);
  const [activeFilter, setActiveFilter] = useState("Tất cả");

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === "Tất cả") return products;
    return products.filter((product) => product.category?.title === activeFilter);
  }, [activeFilter, products]);

  return (
    <div>
      <section className="sticky top-17 lg:top-20 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 py-4">
        <Container>
          <div className="flex items-center justify-start lg:justify-center gap-8 overflow-x-auto no-scrollbar">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`text-[11px] uppercase tracking-[0.2em] font-bold whitespace-nowrap transition-colors duration-300 pb-1 border-b-2 ${
                  activeFilter === filter ? "text-primary-400 border-primary-400" : "text-gray-400 border-transparent hover:text-gray-900"
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {filter}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const slug = project.metadata?.slug?.current;
              const href = slug ? `/${locale}/du-an/${slug}` : "#";

              return (
                <m.div key={project._id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="group cursor-pointer mb-8">
                  <Link href={href} className="block">
                    <div className="relative w-full aspect-4/3 mb-8 overflow-hidden bg-gray-100">
                      {project.coverImage ? (
                        <Img image={project.coverImage} alt={project.title || "Project"} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                      ) : null}
                      <div className="absolute top-6 left-6 flex flex-wrap gap-2 max-w-[80%]">
                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-bold text-gray-900 shadow-sm">{project.category?.title || "Dự án"}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-4 transition-colors group-hover:text-primary-400" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {project.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <p className="text-gray-500 font-light text-sm tracking-wide">{project.description || " "}</p>
                        <div className="w-8 h-px bg-gray-300 group-hover:bg-primary-400 group-hover:w-16 transition-all duration-500"></div>
                      </div>
                    </div>
                  </Link>
                </m.div>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
