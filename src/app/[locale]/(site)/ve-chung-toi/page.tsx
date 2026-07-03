"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { m, LazyMotion, domAnimation, Variants } from "framer-motion";
import { BiTargetLock, BiShow, BiShield, BiHeart, BiTrophy } from "react-icons/bi";
import Container from "@/components/ui/Container";
import { BsFillLightbulbFill } from "react-icons/bs";

const VISION_MISSION_DATA = [
  {
    title: "Tầm nhìn",
    description: "Trở thành biểu tượng dẫn đầu trong lĩnh vực phát triển và phân phối bất động sản cao cấp tại Việt Nam, kiến tạo những di sản kiến trúc vượt thời gian và vươn tầm quốc tế.",
    icon: BiShow,
  },
  {
    title: "Sứ mệnh",
    description: "Trao gửi những giá trị sống đích thực thông qua các sản phẩm bất động sản hoàn mỹ về thiết kế, vượt trội về chất lượng và mang lại giá trị gia tăng bền vững cho nhà đầu tư.",
    icon: BiTargetLock,
  },
];

const CORE_VALUES_DATA = [
  {
    id: "01",
    title: "Tín",
    subtitle: "Uy Tín",
    description: "Cam kết thực hiện đúng trách nhiệm, đảm bảo tính minh bạch và bảo vệ tối đa quyền lợi của khách hàng trong mọi giao dịch.",
    icon: BiShield,
  },
  {
    id: "02",
    title: "Tâm",
    subtitle: "Tận Tâm",
    description: "Đặt lợi ích và trải nghiệm của khách hàng làm trọng tâm, luôn đồng hành và tư vấn bằng sự trung thực, thấu hiểu.",
    icon: BiHeart,
  },
  {
    id: "03",
    title: "Trí",
    subtitle: "Trí Tuệ",
    description: "Không ngừng nâng cao chuyên môn và năng lực phân tích thị trường để mang đến những giải pháp đầu tư an toàn, hiệu quả.",
    icon: BsFillLightbulbFill,
  },
  {
    id: "04",
    title: "Tinh",
    subtitle: "Tinh Chọn",
    description: "Xây dựng đội ngũ chuyên nghiệp, quy trình làm việc chuẩn xác và chỉ lựa chọn phân phối những dự án có giá trị thực.",
    icon: BiTrophy,
  },
];

const LEADERS_DATA = [
  {
    name: "Phạm Đình Tuấn",
    position: "Chủ tịch Hội đồng Quản trị",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Lê Đỗ Cẩm Tiên",
    position: "Tổng Giám Đốc",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Nguyễn Hoàng Nam",
    position: "Phó Tổng Giám Đốc Đầu Tư",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Trần Minh Anh",
    position: "Giám Đốc Phát Triển Kinh Doanh",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
  },
];

const STATS_DATA = [
  { value: "20+", label: "Năm kinh nghiệm" },
  { value: "50+", label: "Dự án đẳng cấp" },
  { value: "10K+", label: "Khách hàng tin chọn" },
  { value: "98%", label: "Tỷ lệ hài lòng" },
];

const PARTNERS_DATA = [
  {
    name: "Vinhomes",
    logoSrc: "/images/partners/logo-capitaland.png",
  },
  {
    name: "Novaland",
    logoSrc: "/images/partners/logo-gamuda-land.png",
  },
  {
    name: "Vinhomes",
    logoSrc: "/images/partners/logo-gs.png",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-keppel-land.png",
  },

  {
    name: "",
    logoSrc: "/images/partners/logo-khang-dien.png",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-masterise-homes.png",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-mik.jpg",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-phu-my-hung.png",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-son-kim-land.png",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-tap-doan-ecopark-1.png",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-van-phuc-group.png",
  },
  {
    name: "",
    logoSrc: "/images/partners/logo-vinhomes.png",
  },
];

export default function AboutUsPage() {
  const params = useParams();
  const locale = params?.locale || "vi";

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const stagger: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  return (
    <LazyMotion features={domAnimation}>
      <div className="bg-gray-50/30 min-h-screen pb-10 lg:pb-20">
        {/* HERO SECTION */}
        <section className="relative w-full py-20 lg:py-32 bg-gray-900 overflow-hidden flex items-center min-h-[50vh] lg:min-h-[60vh]">
          <div className="absolute inset-0 z-0">
            <Image src="/images/banner-bg.webp" alt="Về chúng tôi - Đông Hoà Property" fill priority className="object-cover object-center opacity-40 scale-105" />
            <div className="absolute inset-0 bg-linear-to-t from-gray-900 via-gray-900/70 to-transparent" />
          </div>

          <Container className="relative z-10 text-center">
            <m.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl mx-auto">
              <m.div
                variants={fadeUp}
                className="flex items-center justify-center gap-2 text-primary-400 mb-4 text-sm font-semibold uppercase tracking-wider"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                <span>Đông Hoà Property</span>
              </m.div>
              <m.h1 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-md" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Về Chúng Tôi
              </m.h1>
              <m.p variants={fadeUp} className="text-gray-300 text-lg lg:text-xl leading-relaxed">
                Kiến tạo di sản – Đồng hành cùng sự thịnh vượng
              </m.p>
            </m.div>
          </Container>
        </section>

        {/* BREADCRUMB */}
        <nav className="flex items-center flex-wrap gap-2 text-sm text-gray-500 font-medium my-8">
          <Container>
            <Link href={`/${locale}`} className="hover:text-primary-400 transition-colors">
              Trang chủ
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-primary-400">Về chúng tôi</span>
          </Container>
        </nav>

        {/* VISION & MISSION */}
        <section className="py-20 lg:py-32 bg-white relative overflow-hidden border-t border-gray-100">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-0">
              {VISION_MISSION_DATA.map((item, index) => (
                <m.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  className={`relative ${index === 0 ? "lg:pr-20 lg:border-r border-gray-200" : "lg:pl-20"}`}
                >
                  <div className="flex items-center gap-6 mb-8">
                    <div className="w-16 h-16 rounded-full bg-primary-400/10 flex items-center justify-center text-primary-400">
                      <item.icon size={32} />
                    </div>
                    <h3 className="text-4xl md:text-5xl font-bold text-gray-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-gray-600 text-lg md:text-xl leading-relaxed font-light">{item.description}</p>
                </m.div>
              ))}
            </div>
          </Container>
        </section>

        {/* CORE VALUES */}
        <section className="py-20 lg:py-32 bg-[#020110] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary-400/50 to-transparent"></div>
          <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-400/10 rounded-full blur-[100px] pointer-events-none"></div>

          <Container className="relative z-10">
            <m.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="mb-12 lg:mb-20 flex flex-col items-center">
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Giá Trị Cốt Lõi
              </h2>
              <div className="w-20 h-[2px] bg-primary-400"></div>
            </m.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
              {CORE_VALUES_DATA.map((item, index) => (
                <m.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: index * 0.15, duration: 0.6 } } }}
                  className="group"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-4xl font-light text-white/10 group-hover:text-primary-400/50 transition-colors duration-500" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      {item.id}
                    </span>
                    <div className="h-[1px] w-full bg-white/10 group-hover:bg-primary-400/30 transition-colors duration-500"></div>
                  </div>

                  <div className="text-primary-400 mb-6 transform group-hover:-translate-y-1 transition-transform duration-500 origin-left">
                    <item.icon size={36} />
                  </div>

                  <div className="mb-4">
                    <h3 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                      {item.title}
                    </h3>
                    <h4 className="text-primary-400 text-sm font-semibold uppercase tracking-widest">{item.subtitle}</h4>
                  </div>

                  <p className="text-gray-400 leading-relaxed font-light text-sm">{item.description}</p>
                </m.div>
              ))}
            </div>
          </Container>
        </section>

        {/* LEADERSHIP */}
        <section className="py-20 lg:py-28">
          <Container>
            <div className="text-center mb-16 lg:mb-20">
              <span className="text-primary-400 text-sm font-semibold uppercase tracking-wider mb-4 block" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Con người
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Những Người Cầm Lái
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
                Đội ngũ lãnh đạo của Đông Hòa là những chuyên gia hàng đầu trong lĩnh vực bất động sản với nhiều năm kinh nghiệm và tâm huyết.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {LEADERS_DATA.map((leader, index) => (
                <m.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: index * 0.1, duration: 0.6 } } }}
                  className="group"
                >
                  <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden mb-6 bg-gray-200 shadow-md">
                    <Image src={leader.image} alt={leader.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0" />
                  </div>
                  <div className="text-center">
                    <h4 className="text-xl font-bold text-gray-900 mb-1">{leader.name}</h4>
                    <p className="text-primary-400 text-sm font-medium">{leader.position}</p>
                  </div>
                </m.div>
              ))}
            </div>
          </Container>
        </section>

        {/* PARTNERS SECTION */}
        <section className="py-20 lg:py-28 bg-white border-t border-gray-100">
          <Container>
            <div className="text-center mb-16">
              <span className="text-primary-400 text-sm font-semibold uppercase tracking-wider mb-4 block" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Bảo chứng uy tín
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Đối Tác Chiến Lược
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Đông Hòa tự hào đồng hành cùng các chủ đầu tư và thương hiệu quản lý bất động sản hàng đầu khu vực.</p>
            </div>

            <m.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={stagger}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center opacity-70"
            >
              {PARTNERS_DATA.map((partner, index) => (
                <m.div key={index} variants={fadeUp} className="relative h-12 md:h-16 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer hover:scale-105">
                  <Image src={partner.logoSrc} alt={partner.name} fill className="object-contain" />
                </m.div>
              ))}
            </m.div>
          </Container>
        </section>
      </div>
    </LazyMotion>
  );
}
