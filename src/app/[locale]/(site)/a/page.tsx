"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { m, LazyMotion, domAnimation, Variants } from "framer-motion";
import Container from "@/components/ui/Container";

const CATEGORIES = ["Tất cả", "Đang mở bán", "Sắp ra mắt", "Đã bàn giao"];

const PROJECTS_DATA = [
  {
    id: "lusso-saigon",
    title: "Lusso Saigon",
    location: "Thành phố Hồ Chí Minh",
    description: "Tháp căn hộ thương hiệu (Branded Residences) đẳng cấp thuộc La Pura, vận hành bởi WorldHotels.",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    status: "Đang mở bán",
    tags: ["Căn hộ hạng sang", "Branded Residences"],
    link: "/lusso-saigon",
  },
  {
    id: "la-tien-villa",
    title: "La Tiên Villa",
    location: "Nha Trang, Khánh Hoà",
    description: "Tọa lạc trên vị trí bán đảo hiếm có với thế đất 'lưng tựa núi tiên, mặt nghênh vịnh Ngọc'.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    status: "Sắp ra mắt",
    tags: ["Biệt thự biển", "Nghỉ dưỡng"],
    link: "#",
  },
  {
    id: "vinhomes-pearl-bay",
    title: "Vinhomes Pearl Bay",
    location: "Đà Nẵng",
    description: "Khu đô thị sinh thái khép kín với quy mô 34ha, mang đến chuẩn mực sống nghỉ dưỡng tại gia.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80",
    status: "Đang mở bán",
    tags: ["Khu đô thị", "Shophouse"],
    link: "#",
  },
  {
    id: "diamond-heights",
    title: "Diamond Heights",
    location: "Tây Hồ, Hà Nội",
    description: "Tòa tháp biểu tượng mới tại trung tâm thủ đô, thiết kế độc bản dành cho giới tinh hoa.",
    image: "https://images.unsplash.com/photo-1541888086925-920a0b23b0dc?auto=format&fit=crop&w=800&q=80",
    status: "Đã bàn giao",
    tags: ["Căn hộ cao cấp", "Penthouse"],
    link: "#",
  },
  {
    id: "forest-edge-villas",
    title: "Forest Edge Villas",
    location: "Đà Lạt, Lâm Đồng",
    description: "Bộ sưu tập 12 căn biệt thự đơn lập ẩn mình giữa tán rừng nguyên sinh, mang đến không gian sống riêng tư tuyệt đối.",
    image: "https://images.unsplash.com/photo-1464146072230-91cabc968266?auto=format&fit=crop&w=800&q=80",
    status: "Sắp ra mắt",
    tags: ["Biệt thự đơn lập", "Phiên bản giới hạn"],
    link: "#",
  },
  {
    id: "horizon-sky",
    title: "Horizon Sky",
    location: "Thành phố mới Bình Dương",
    description: "Tuyệt tác căn hộ với tầm nhìn panorama đắt giá, trung tâm tài chính mới của khu vực.",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    status: "Đã bàn giao",
    tags: ["Căn hộ cao cấp"],
    link: "#",
  },
];

export default function ProjectsPage() {
  const params = useParams();
  const locale = params?.locale || "vi";
  const [activeFilter, setActiveFilter] = useState("Tất cả");

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const stagger: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const filteredProjects = activeFilter === "Tất cả" ? PROJECTS_DATA : PROJECTS_DATA.filter((project) => project.status === activeFilter);

  return (
    <LazyMotion features={domAnimation}>
      <main className="bg-white min-h-screen">
        {/* TYPOGRAPHY HERO SECTION */}
        <section className="pt-40 pb-20 lg:pt-52 lg:pb-32 px-4 border-b border-gray-100 bg-gray-50/50">
          <Container>
            <m.div initial="hidden" animate="visible" variants={stagger} className="max-w-4xl mx-auto text-center">
              <m.span variants={fadeUp} className="text-primary-400 uppercase tracking-[0.3em] text-xs font-bold mb-6 block" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Danh mục đầu tư
              </m.span>
              <m.h1 variants={fadeUp} className="text-5xl md:text-7xl lg:text-8xl font-light text-gray-900 mb-8 leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Bộ Sưu Tập <br />
                <span className="italic text-gray-400">Tuyệt Tác</span>
              </m.h1>
              <m.p variants={fadeUp} className="text-gray-500 text-lg md:text-xl font-light max-w-2xl mx-auto leading-relaxed">
                Khám phá những dự án bất động sản hạng sang được Đông Hòa tuyển chọn khắt khe, mang đến giá trị sống đích thực và tiềm năng đầu tư vượt trội.
              </m.p>
            </m.div>
          </Container>
        </section>

        {/* STICKY FILTERS */}
        <section className="sticky top-17 lg:top-20 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 py-4">
          <Container>
            <div className="flex items-center justify-start lg:justify-center gap-8 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((filter) => (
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

        {/* PROJECT GRID */}
        <section className="py-20 lg:py-32">
          <Container>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-x-20 lg:gap-y-24">
              {filteredProjects.map((project, idx) => (
                <m.div key={project.id} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="group cursor-pointer">
                  <Link href={project.link} className="block">
                    <div className="relative w-full aspect-4/3 mb-8 overflow-hidden bg-gray-100">
                      <Image src={project.image} alt={project.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                      <div className="absolute top-6 left-6 flex flex-wrap gap-2 max-w-[80%]">
                        <span className="bg-white/90 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-bold text-gray-900 shadow-sm">{project.status}</span>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-3xl md:text-4xl font-light text-gray-900 mb-4 transition-colors group-hover:text-primary-400" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        {project.title}
                      </h3>
                      <div className="flex items-center justify-between">
                        <p className="text-gray-500 font-light text-sm tracking-wide">{project.location}</p>
                        <div className="w-8 h-px bg-gray-300 group-hover:bg-primary-400 group-hover:w-16 transition-all duration-500"></div>
                      </div>
                    </div>
                  </Link>
                </m.div>
              ))}
            </div>
          </Container>
        </section>
      </main>
    </LazyMotion>
  );
}
